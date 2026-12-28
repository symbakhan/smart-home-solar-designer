from dotenv import load_dotenv
load_dotenv()
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.schemas.design import DesignRequest, DesignResponse
from app.services.gemini_service import get_recommendation

app = FastAPI(title="Smart Home Solar Designer")
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173"], allow_methods=["*"], allow_headers=["*"])

APPLIANCES = ["Refrigerator","Air Conditioner","Fan","Lights","Television","Washing Machine","Microwave","Water Pump","Computer"]

@app.get("/api/health")
def health(): return {"status": "ok"}

@app.get("/api/appliances")
def appliances(): return {"appliances": [{"name": n} for n in APPLIANCES]}

@app.post("/api/design", response_model=DesignResponse)
def design(req: DesignRequest): return get_recommendation(req)
