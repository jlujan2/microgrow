from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.db import get_db
from app.models.grow import Grow
from app.schemas.grow import GrowOut, GrowCreate, GrowUpdate

router = APIRouter(prefix="/grows", tags=["grows"])

@router.get("", response_model=list[GrowOut])
def list_grows(db: Session = Depends(get_db)):
    return db.query(Grow).all()

@router.post("", response_model=GrowOut)
def create_grow(payload: GrowCreate, db: Session = Depends(get_db)):
    existing = db.get(Grow, payload.id)
    if existing:
        raise HTTPException(status_code=409, detail="Grow already exists")

    g = Grow(**payload.model_dump())
    db.add(g)
    db.commit()
    db.refresh(g)
    return g

@router.patch("/{grow_id}", response_model=GrowOut)
def update_grow(grow_id: str, payload: GrowUpdate, db: Session = Depends(get_db)):
    g = db.get(Grow, grow_id)
    if not g:
        raise HTTPException(status_code=404, detail="Grow not found")

    data = payload.model_dump(exclude_unset=True)
    for k, v in data.items():
        setattr(g, k, v)
    db.commit()
    db.refresh(g)
    return g

@router.delete("/{grow_id}")
def delete_grow(grow_id: str, db: Session = Depends(get_db)):
    g = db.get(Grow, grow_id)
    if not g:
        return {"ok": True}
    db.delete(g)
    db.commit()
    return {"ok": True}
