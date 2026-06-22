"""Backend API tests for lead-magnet endpoints (/api/leadmagnet/*)."""
import os
import pytest
import requests

BASE_URL = os.environ['REACT_APP_BACKEND_URL'].rstrip('/') if os.environ.get('REACT_APP_BACKEND_URL') else None

# Fallback if env not set in test container; read from frontend/.env
if not BASE_URL:
    try:
        from pathlib import Path
        for line in Path('/app/frontend/.env').read_text().splitlines():
            if line.startswith('REACT_APP_BACKEND_URL='):
                BASE_URL = line.split('=', 1)[1].strip().rstrip('/')
                break
    except Exception:
        pass

API = f"{BASE_URL}/api"
ADMIN_PASSWORD = "krasnodar2025"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="module")
def admin_session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json", "X-Admin-Token": ADMIN_PASSWORD})
    return s


# ---------------- Subscribe ----------------
class TestLeadMagnetSubscribe:
    def test_subscribe_valid(self, session, admin_session):
        payload = {"name": "TEST_LM_Ivan", "email": "test_lm@example.com", "phone": "+71234567890"}
        r = session.post(f"{API}/leadmagnet/subscribe", json=payload)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data.get("ok") is True
        assert data.get("download_url") == "/api/leadmagnet/download"

        # Verify lead persisted with source='leadmagnet'
        lr = admin_session.get(f"{API}/leads")
        assert lr.status_code == 200
        leads = lr.json()
        found = [l for l in leads if l.get("name") == "TEST_LM_Ivan" and l.get("source") == "leadmagnet"]
        assert len(found) >= 1, "Lead magnet subscription did not persist as a lead with source='leadmagnet'"
        assert found[0]["email"] == "test_lm@example.com"

    def test_subscribe_without_phone(self, session):
        payload = {"name": "TEST_LM_NoPhone", "email": "nophone@example.com"}
        r = session.post(f"{API}/leadmagnet/subscribe", json=payload)
        assert r.status_code == 200
        assert r.json().get("download_url") == "/api/leadmagnet/download"

    def test_subscribe_invalid_email_returns_422(self, session):
        r = session.post(f"{API}/leadmagnet/subscribe",
                         json={"name": "TEST_LM_Bad", "email": "not-an-email"})
        assert r.status_code == 422, r.text

    def test_subscribe_missing_email_returns_422(self, session):
        r = session.post(f"{API}/leadmagnet/subscribe", json={"name": "TEST_LM_NoEmail"})
        assert r.status_code == 422

    def test_subscribe_missing_name_returns_422(self, session):
        r = session.post(f"{API}/leadmagnet/subscribe", json={"email": "x@y.ru"})
        assert r.status_code == 422


# ---------------- Download ----------------
class TestLeadMagnetDownload:
    def test_download_returns_pdf(self, session):
        r = session.get(f"{API}/leadmagnet/download")
        assert r.status_code == 200
        assert r.headers.get("content-type", "").startswith("application/pdf")
        assert r.content[:5] == b"%PDF-", "Response does not start with PDF magic bytes"
        assert len(r.content) > 500, "PDF seems too small"


# ---------------- Cleanup ----------------
def test_zz_cleanup_leadmagnet(admin_session):
    r = admin_session.get(f"{API}/leads")
    if r.status_code == 200:
        for lead in r.json():
            if lead.get("name", "").startswith("TEST_LM_"):
                admin_session.delete(f"{API}/leads/{lead['id']}")
