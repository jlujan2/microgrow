from pydantic import BaseModel

class CropOut(BaseModel):
    id: str
    name: str
    days_to_harvest: int
    image_url: str | None = None

    class Config:
        from_attributes = True
