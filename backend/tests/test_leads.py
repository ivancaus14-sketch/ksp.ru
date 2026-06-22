"""Backend API tests for КраснодарСталь Проект (leads + admin)."""
import os
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://industrial-metal-krd.preview.emergentagent.com').rstrip('/')
API = f"{BASE_URL}/api"
ADMIN_PASSWORD = "krasnodar2025"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


@pytest.fixture(scope="module")
def admin_token(session):
    r = session.post(f"{API}/admin/login", json={"password": ADMIN_PASSWORD})
    assert r.status_code == 200, r.text
    data = r.json()
    assert "token" in data and data.get("ok") is True
    return data["token"]


@pytest.fixture(scope="module")
def admin_session(admin_token):
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json", "X-Admin-Token": admin_token})
    return s


# ---------------- Health ----------------
def test_root(session):
    r = session.get(f"{API}/")
    assert r.status_code == 200
    assert r.json().get("status") == "ok"


# ---------------- Admin login ----------------
class TestAdminLogin:
    def test_wrong_password_returns_401(self, session):
        r = session.post(f"{API}/admin/login", json={"password": "wrong"})
        assert r.status_code == 401

    def test_correct_password_returns_token(self, session):
        r = session.post(f"{API}/admin/login", json={"password": ADMIN_PASSWORD})
        assert r.status_code == 200
        data = r.json()
        assert data["token"] == ADMIN_PASSWORD
        assert data["ok"] is True


# ---------------- Lead creation ----------------
class TestLeadCreate:
    def test_create_contact_lead(self, session):
        payload = {"name": "TEST_Ivan", "phone": "+79991112233", "source": "contact",
                   "email": "t@t.ru", "message": "Hello"}
        r = session.post(f"{API}/leads", json=payload)
        assert r.status_code == 200, r.text
        d = r.json()
        assert d["name"] == "TEST_Ivan"
        assert d["phone"] == "+79991112233"
        assert d["source"] == "contact"
        assert d["status"] == "new"
        assert "id" in d and len(d["id"]) > 0

    def test_create_calculator_lead_with_calc_data(self, session):
        payload = {"name": "TEST_Calc", "phone": "+79992223344", "source": "calculator",
                   "calc_data": {"tons": 10, "estimate": 1500000}}
        r = session.post(f"{API}/leads", json=payload)
        assert r.status_code == 200
        d = r.json()
        assert d["source"] == "calculator"
        assert d["calc_data"]["tons"] == 10

    def test_create_missing_required_fields(self, session):
        r = session.post(f"{API}/leads", json={"name": "Only"})
        assert r.status_code == 422


# ---------------- Auth required ----------------
class TestAuthRequired:
    def test_list_leads_no_token(self, session):
        r = session.get(f"{API}/leads")
        assert r.status_code == 401

    def test_list_leads_wrong_token(self, session):
        r = session.get(f"{API}/leads", headers={"X-Admin-Token": "bad"})
        assert r.status_code == 401

    def test_stats_no_token(self, session):
        r = session.get(f"{API}/leads/stats")
        assert r.status_code == 401


# ---------------- List + Stats + CRUD with admin ----------------
class TestAdminLeadOperations:
    def test_list_leads_sorted_desc(self, admin_session):
        r = admin_session.get(f"{API}/leads")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        # Sorted by created_at desc
        if len(data) >= 2:
            assert data[0]["created_at"] >= data[1]["created_at"]

    def test_stats_returns_counts(self, admin_session):
        r = admin_session.get(f"{API}/leads/stats")
        assert r.status_code == 200
        d = r.json()
        for k in ["total", "new", "in_progress", "done"]:
            assert k in d
            assert isinstance(d[k], int)
        assert d["total"] >= d["new"]

    def test_update_status_and_verify(self, session, admin_session):
        # Create a fresh lead
        cr = session.post(f"{API}/leads", json={"name": "TEST_Upd", "phone": "+70000000001", "source": "quote"})
        lid = cr.json()["id"]
        # Patch
        pr = admin_session.patch(f"{API}/leads/{lid}", json={"status": "in_progress"})
        assert pr.status_code == 200
        assert pr.json()["status"] == "in_progress"
        # Verify via GET list
        lr = admin_session.get(f"{API}/leads")
        found = [x for x in lr.json() if x["id"] == lid]
        assert found and found[0]["status"] == "in_progress"

    def test_delete_lead_and_verify(self, session, admin_session):
        cr = session.post(f"{API}/leads", json={"name": "TEST_Del", "phone": "+70000000002", "source": "contact"})
        lid = cr.json()["id"]
        dr = admin_session.delete(f"{API}/leads/{lid}")
        assert dr.status_code == 200
        # Verify not in list
        lr = admin_session.get(f"{API}/leads")
        assert not any(x["id"] == lid for x in lr.json())

    def test_update_nonexistent_returns_404(self, admin_session):
        r = admin_session.patch(f"{API}/leads/nonexistent-id-xyz", json={"status": "done"})
        assert r.status_code == 404

    def test_delete_nonexistent_returns_404(self, admin_session):
        r = admin_session.delete(f"{API}/leads/nonexistent-id-xyz")
        assert r.status_code == 404


# ---------------- Cleanup ----------------
def test_zz_cleanup(admin_session):
    """Cleanup TEST_ leads created during tests."""
    r = admin_session.get(f"{API}/leads")
    if r.status_code == 200:
        for lead in r.json():
            if lead.get("name", "").startswith("TEST_"):
                admin_session.delete(f"{API}/leads/{lead['id']}")
