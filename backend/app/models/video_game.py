from sqlalchemy import Column, Integer, String, Float, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base


class VideoGame(Base):
    __tablename__ = "video_game_sales"

    id = Column(Integer, primary_key=True, autoincrement=True)

    dataset_id = Column(
        Integer,
        ForeignKey("datasets.id"),
        nullable=False,
        index=True
    )

    rank = Column(Integer)
    name = Column(String(255), nullable=False)
    platform = Column(String(50), nullable=False)
    year = Column(Integer)
    genre = Column(String(100))
    publisher = Column(String(255))

    na_sales = Column(Float)
    eu_sales = Column(Float)
    jp_sales = Column(Float)
    other_sales = Column(Float)
    global_sales = Column(Float)

    dataset = relationship(
        "Dataset",
        back_populates="games"
    )