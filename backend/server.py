from fastapi import FastAPI, APIRouter, HTTPException, Header, Depends
from fastapi.responses import FileResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
from pathlib import Path
from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone

from leadmagnet_pdf import build_pdf, PDF_PATH
from email_notifier import send_new_lead_notification

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Ensure lead-magnet PDF exists
try:
    build_pdf(force=False)
except Exception as _e:  # noqa: BLE001
    logging.getLogger(__name__).warning(f"Lead magnet PDF generation skipped: {_e}")

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'admin123')

app = FastAPI(title="КраснодарСталь Проект API")
api_router = APIRouter(prefix="/api")


# ---------------------- Models ----------------------
class LeadCreate(BaseModel):
    model_config = ConfigDict(extra="ignore")
    name: str
    phone: str
    email: Optional[str] = None
    message: Optional[str] = None
    source: str = "contact"  # contact | calculator | quote
    calc_data: Optional[Dict[str, Any]] = None


class Lead(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    message: Optional[str] = None
    source: str = "contact"
    calc_data: Optional[Dict[str, Any]] = None
    status: str = "new"  # new | in_progress | done
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class AdminLogin(BaseModel):
    password: str


class LeadStatusUpdate(BaseModel):
    status: str


class LeadMagnetSubscribe(BaseModel):
    model_config = ConfigDict(extra="ignore")
    name: str
    email: EmailStr
    phone: Optional[str] = None


# ---------------------- Auth dependency ----------------------
async def require_admin(x_admin_token: Optional[str] = Header(default=None)):
    if not x_admin_token or x_admin_token != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Неверный токен администратора")
    return True


# ---------------------- Routes ----------------------
@api_router.get("/")
async def root():
    return {"message": "КраснодарСталь Проект API", "status": "ok"}


@api_router.post("/leads", response_model=Lead)
async def create_lead(payload: LeadCreate):
    lead = Lead(**payload.model_dump())
    doc = lead.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.leads.insert_one(doc)
    # Fire-and-forget email notification (errors are logged inside the helper)
    asyncio.create_task(send_new_lead_notification(doc))
    return lead


@api_router.get("/leads", response_model=List[Lead])
async def list_leads(_: bool = Depends(require_admin)):
    docs = await db.leads.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for d in docs:
        if isinstance(d.get('created_at'), str):
            d['created_at'] = datetime.fromisoformat(d['created_at'])
    return docs


@api_router.patch("/leads/{lead_id}", response_model=Lead)
async def update_lead(lead_id: str, payload: LeadStatusUpdate, _: bool = Depends(require_admin)):
    result = await db.leads.update_one({"id": lead_id}, {"$set": {"status": payload.status}})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Заявка не найдена")
    doc = await db.leads.find_one({"id": lead_id}, {"_id": 0})
    if isinstance(doc.get('created_at'), str):
        doc['created_at'] = datetime.fromisoformat(doc['created_at'])
    return doc


@api_router.delete("/leads/{lead_id}")
async def delete_lead(lead_id: str, _: bool = Depends(require_admin)):
    result = await db.leads.delete_one({"id": lead_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Заявка не найдена")
    return {"ok": True}


@api_router.get("/leads/stats")
async def lead_stats(_: bool = Depends(require_admin)):
    pipeline = [
        {"$facet": {
            "total": [{"$count": "n"}],
            "new": [{"$match": {"status": "new"}}, {"$count": "n"}],
            "in_progress": [{"$match": {"status": "in_progress"}}, {"$count": "n"}],
            "done": [{"$match": {"status": "done"}}, {"$count": "n"}],
        }}
    ]
    result = await db.leads.aggregate(pipeline).to_list(1)
    facet = result[0] if result else {}

    def _count(key: str) -> int:
        bucket = facet.get(key) or []
        return bucket[0].get("n", 0) if bucket else 0

    return {
        "total": _count("total"),
        "new": _count("new"),
        "in_progress": _count("in_progress"),
        "done": _count("done"),
    }


@api_router.post("/admin/login")
async def admin_login(payload: AdminLogin):
    if payload.password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Неверный пароль")
    return {"token": ADMIN_PASSWORD, "ok": True}


@api_router.post("/leadmagnet/subscribe")
async def leadmagnet_subscribe(payload: LeadMagnetSubscribe):
    """Save email as a lead and return the PDF download URL."""
    lead = Lead(
        name=payload.name,
        phone=payload.phone or "—",
        email=str(payload.email),
        source="leadmagnet",
        message="Скачал чек-лист «10 ошибок при заказе металлоконструкций»",
    )
    doc = lead.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.leads.insert_one(doc)
    asyncio.create_task(send_new_lead_notification(doc))
    return {"ok": True, "download_url": "/api/leadmagnet/download"}


@api_router.get("/leadmagnet/download")
async def leadmagnet_download():
    if not PDF_PATH.exists():
        build_pdf(force=True)
    return FileResponse(
        path=str(PDF_PATH),
        media_type="application/pdf",
        filename="krasnodarstal-10-oshibok.pdf",
    )


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
