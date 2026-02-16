from sqlalchemy import String, Integer
from sqlalchemy.orm import Mapped, mapped_column
from app.core.db import Base

class CropType(Base):
    __tablename__ = "crop_types"

    id: Mapped[str] = mapped_column(String(50), primary_key=True)  # "peas"
    name: Mapped[str] = mapped_column(String(120), nullable=False)
    days_to_harvest: Mapped[int] = mapped_column(Integer, nullable=False)
    image_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
