from fastapi.testclient import TestClient
from app.main import app
client=TestClient(app)
def test_health(): assert client.get("/health").json()["status"]=="ok"
def test_route_optimizer_starts_at_hub():
 r=client.post("/routes/optimize",json={"stops":[{"id":"hub","latitude":25.6,"longitude":85.1},{"id":"far","latitude":20.3,"longitude":85.8},{"id":"near","latitude":25.7,"longitude":85.2}]})
 assert r.status_code==200 and r.json()["order"][0]=="hub" and r.json()["order"][1]=="near"
def test_rejects_invalid_coordinate():
 r=client.post("/routes/optimize",json={"stops":[{"id":"bad","latitude":120,"longitude":85}]})
 assert r.status_code==422
