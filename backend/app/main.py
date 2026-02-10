from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import select, desc

from .db import Base, engine, get_db
from .models import Reading
from .schemas import ReadingIn, ReadingOut

# Phase 1: auto-create tables on startup (good enough for now)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Microgrow Monitor API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    return {"ok": True}

@app.post("/readings", response_model=ReadingOut)
def create_reading(payload: ReadingIn, db: Session = Depends(get_db)):
    r = Reading(**payload.model_dump())
    db.add(r)
    db.commit()
    db.refresh(r)
    return r

@app.get("/readings/latest")
def latest(db: Session = Depends(get_db)):
    # latest reading per (device_id, sensor)
    rows = db.execute(
        select(Reading).order_by(desc(Reading.ts)).limit(500)
    ).scalars().all()

    latest_map = {}
    for r in rows:
        key = (r.device_id, r.sensor)
        if key not in latest_map:
            latest_map[key] = r

    return [
        ReadingOut.model_validate(v).model_dump()
        for v in latest_map.values()
    ]

@app.get("/readings")
def list_readings(device_id: str, sensor: str, limit: int = 500, db: Session = Depends(get_db)):
    rows = db.execute(
        select(Reading)
        .where(Reading.device_id == device_id, Reading.sensor == sensor)
        .order_by(desc(Reading.ts))
        .limit(limit)
    ).scalars().all()

    rows = list(reversed(rows))  # ascending for chart
    return [ReadingOut.model_validate(r).model_dump() for r in rows]
