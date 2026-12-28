import os, json
from fastapi import HTTPException
from app.schemas.design import DesignResponse
from app.prompts.solar_prompt import build_prompt

def get_recommendation(req):
    key = os.getenv("GEMINI_API_KEY")
    if not key or key == "your_gemini_api_key_here":
        raise HTTPException(503, "GEMINI_API_KEY missing. Add it to backend/.env")
    try:
        from google import genai
        client = genai.Client(api_key=key)
        model = os.getenv("GEMINI_MODEL", "gemini-2.0-flash")
        resp = client.models.generate_content(model=model, contents=build_prompt(req),
            config={"response_mime_type": "application/json"})
        data = json.loads(resp.text)
        return DesignResponse(**data)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(502, f"AI service error: {e}")
