from pydantic import BaseModel, Field
from typing import List, Literal, Optional

class Appliance(BaseModel):
    name: str = Field(min_length=1)
    quantity: int = Field(gt=0, le=100)
    hours_per_day: Optional[float] = Field(default=None, ge=0, le=24)

class DesignRequest(BaseModel):
    appliances: List[Appliance] = Field(min_length=1)
    monthly_bill_range: str
    backup_hours: Literal[2,4,6,8]
    system_type: Literal["hybrid","on-grid","off-grid"]

class DesignResponse(BaseModel):
    daily_consumption_kwh: float
    solar_pv_capacity_kw: float
    inverter_capacity_kw: float
    battery_capacity_kwh: float
    panel_count: int
    assumed_panel_wattage_w: float
    explanation: str
    assumptions: List[str]
    limitations: List[str]
