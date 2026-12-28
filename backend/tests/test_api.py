import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
from fastapi.testclient import TestClient
from app.main import app
client = TestClient(app)

def test_health():
    assert client.get("/api/health").json() == {"status": "ok"}

def test_appliances():
    assert len(client.get("/api/appliances").json()["appliances"]) >= 5

def test_validation_rejects_zero_quantity():
    r = client.post("/api/design", json={"appliances":[{"name":"Fan","quantity":0}],"monthly_bill_range":"10000-20000 PKR","backup_hours":4,"system_type":"hybrid"})
    assert r.status_code == 422
