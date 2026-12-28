# Smart Home Solar System Designer

AI-powered preliminary solar sizing prototype using React, FastAPI and Gemini API.
**Estimates only — not installation-ready. Professional load assessment required.**

## Run backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\Activate.ps1
pip install -r requirements.txt
cp .env.example .env        # add your GEMINI_API_KEY in .env (never commit it)
uvicorn app.main:app --reload --port 8000
```

## Run frontend
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173

## API
- `GET /api/health`
- `GET /api/appliances`
- `POST /api/design`

Sample request:
```json
{"appliances":[{"name":"Refrigerator","quantity":2,"hours_per_day":24},{"name":"Fan","quantity":5,"hours_per_day":8}],"monthly_bill_range":"10000-20000 PKR","backup_hours":4,"system_type":"hybrid"}
```

Sample response: daily_consumption_kwh, solar_pv_capacity_kw, inverter_capacity_kw, battery_capacity_kwh, panel_count, assumed_panel_wattage_w, explanation, assumptions, limitations.

## Tests
```bash
cd backend && pytest
```

## Git workflow
Use feature branches (feature/solar-form, feature/gemini-integration, ...), meaningful commits (feat:, fix:, docs:), push branch, open PR into main.

## Screenshots

Demo result screenshot will be added here.
