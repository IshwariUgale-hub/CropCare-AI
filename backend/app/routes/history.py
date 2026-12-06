
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.models.detection import DetectionHistory
from app.utils.dependencies import get_current_user

router = APIRouter(prefix="/history", tags=["Detection History"])


@router.get("/")
def get_detection_history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    records = (
        db.query(DetectionHistory)
        .filter(DetectionHistory.user_id == current_user.id)
        .order_by(DetectionHistory.created_at.desc())
        .all()
    )

    return [
        {
            "id": record.id,
            "crop_name": record.crop_name,
            "disease_name": record.disease_name,
            "confidence": record.confidence,
            "image_path": record.image_path,
            "status": record.status,
            "created_at": record.created_at
        }
        for record in records
    ]
