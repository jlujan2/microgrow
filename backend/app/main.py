from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import select, desc

from .db import Base, engine, get_db
from app.models.crop import CropType
from app.models.grow import Grow

# Phase 1: auto-create tables on startup (good enough for now)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Microgrow Monitor API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in settings.CORS_ORIGINS.split(",")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(api_router, prefix="/api")

@app.get("/health")
def health():
    return {"ok": True}

