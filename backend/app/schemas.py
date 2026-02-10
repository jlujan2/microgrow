from datetime import datetime
from pydantic import BaseModel, Field

class ReadingIn(BaseModel):
    device_id: str = Field(..., max_length=64)
    sensor: str = Field(..., max_length=64)
    value: float
    unit: str = ""

class ReadingOut(BaseModel):
    id: int
    device_id: str
    sensor: str
    value: float
    unit: str
    ts: datetime

    class Config:
        from_attributes = True
