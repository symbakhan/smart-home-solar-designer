import json
def build_prompt(req):
    data = req.model_dump()
    return f"""You are an assistant that provides preliminary residential solar system recommendations.
Review the customer requirements below:
{json.dumps(data, indent=2)}
Provide: 1 estimated daily kWh, 2 solar PV kW, 3 inverter kW, 4 battery kWh, 5 panel count and assumed panel wattage, 6 plain-language explanation, 7 assumptions and limitations.
Do not pretend unknown wattages/hours are known. State assumptions. Do not claim installation-ready.
Return ONLY structured JSON with keys: daily_consumption_kwh, solar_pv_capacity_kw, inverter_capacity_kw, battery_capacity_kwh, panel_count, assumed_panel_wattage_w, explanation, assumptions, limitations."""
