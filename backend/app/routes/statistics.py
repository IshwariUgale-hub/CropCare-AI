
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_db
from app.models.user import User
from app.models.detection import DetectionHistory
from app.utils.dependencies import get_current_user

router = APIRouter(prefix="/statistics", tags=["Crop Statistics"])


@router.get("/")
def get_crop_statistics(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    records = (
        db.query(DetectionHistory)
        .filter(DetectionHistory.user_id == current_user.id)
        .all()
    )

    total = len(records)

    healthy = sum(
        1 for record in records if record.status == "Healthy"
    )

    diseased = total - healthy

    crop_wise = {}

    for record in records:
        crop = record.crop_name

        if crop not in crop_wise:
            crop_wise[crop] = {
                "total": 0,
                "healthy": 0,
                "diseased": 0
            }

        crop_wise[crop]["total"] += 1

        if record.status == "Healthy":
            crop_wise[crop]["healthy"] += 1
        else:
            crop_wise[crop]["diseased"] += 1

    average_confidence = (
        round(sum(r.confidence for r in records) / total, 2)
        if total else 0
    )

    return {
        "total_detections": total,
        "healthy_detections": healthy,
        "diseased_detections": diseased,
        "average_confidence": average_confidence,
        "crop_wise_statistics": crop_wise
    }
