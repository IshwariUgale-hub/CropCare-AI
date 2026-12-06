
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, func
from app.database import Base


class DetectionHistory(Base):
    __tablename__ = "detection_history"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    crop_name = Column(String(100), nullable=False)
    disease_name = Column(String(150), nullable=False)
    confidence = Column(Float, nullable=False)

    image_path = Column(String(255), nullable=False)
    heatmap_path = Column(String(255), nullable=True)

    status = Column(String(30), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
