from sqlalchemy import String, Integer, Date, ForeignKey, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.db import Base

class Grow(Base):
    __tablename__ = "grows"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)  # UUID string from frontend
    crop_id: Mapped[str] = mapped_column(ForeignKey("crop_types.id"), nullable=False)
    crop = relationship("CropType")

    status: Mapped[str] = mapped_column(String(30), nullable=False, default="planned")
    location: Mapped[str] = mapped_column(String(120), nullable=False, default="Unassigned")

    planned_start_date: Mapped[str | None] = mapped_column(String(10), nullable=True)   # YYYY-MM-DD
    started_at: Mapped[str | None] = mapped_column(String(10), nullable=True)
    expected_harvest_date: Mapped[str | None] = mapped_column(String(10), nullable=True)

    notes: Mapped[str | None] = mapped_column(Text, nullable=True)
