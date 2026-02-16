from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.db import get_db
from app.models.crop import CropType
from app.schemas.crop import CropOut

router = APIRouter(prefix="/crops", tags=["crops"])

@router.get("", response_model=list[CropOut])
def list_crops(db: Session = Depends(get_db)):
    return db.query(CropType).order_by(CropType.name.asc()).all()
