from pydantic import BaseModel

class GrowBase(BaseModel):
    crop_id: str
    status: str
    location: str
    planned_start_date: str | None = None
    started_at: str | None = None
    expected_harvest_date: str | None = None
    notes: str | None = None

class GrowCreate(GrowBase):
    id: str  # frontend generates UUID

class GrowUpdate(BaseModel):
    status: str | None = None
    location: str | None = None
    planned_start_date: str | None = None
    started_at: str | None = None
    expected_harvest_date: str | None = None
    notes: str | None = None

class GrowOut(GrowBase):
    id: str

    class Config:
        from_attributes = True
