from sqlalchemy import Column, Integer, String, DateTime, func
from sqlalchemy.orm import relationship
from app.core.database import Base


class Dataset(Base):
    __tablename__ = "datasets"

    id = Column(Integer, primary_key=True, autoincrement=True)
    filename = Column(String(255), nullable=False)
    total_rows = Column(Integer, nullable=False)
    created_at = Column(DateTime, server_default=func.now())

    games = relationship(
        "VideoGame",
        back_populates="dataset",
        cascade="all, delete-orphan"
    )