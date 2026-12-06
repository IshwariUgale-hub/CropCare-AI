from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.models.notification import Notification
from app.models.settings import UserSettings
from app.services.email_service import send_email_notification
from app.utils.dependencies import get_current_user

router = APIRouter(prefix="/notifications", tags=["Notifications"])


def serialize(item):
    return {"id": item.id, "title": item.title, "message": item.message,
            "type": item.notification_type, "is_read": item.is_read,
            "created_at": item.created_at.isoformat() if item.created_at else None}


@router.get("/")
def list_notifications(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    items = (db.query(Notification).filter(Notification.user_id == current_user.id)
             .order_by(Notification.created_at.desc()).limit(30).all())
    return [serialize(item) for item in items]


@router.post("/")
def create_notification(data: dict, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    title = str(data.get("title", "")).strip()[:150]
    message = str(data.get("message", "")).strip()[:500]
    kind = str(data.get("type", "general")).strip().lower()
    if not title or not message:
        raise HTTPException(status_code=400, detail="Title and message are required")
    if kind not in {"disease", "weather", "report", "update", "general"}:
        raise HTTPException(status_code=400, detail="Invalid notification type")
    item = Notification(user_id=current_user.id, title=title, message=message, notification_type=kind)
    db.add(item)
    db.commit()
    db.refresh(item)

    preferences = db.query(UserSettings).filter(UserSettings.user_id == current_user.id).first()
    if kind == "weather" and preferences and preferences.weather_alerts and preferences.email_notifications:
        send_email_notification(current_user.email, title, message)

    return serialize(item)


@router.patch("/{notification_id}/read")
def mark_read(notification_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    item = db.query(Notification).filter(Notification.id == notification_id, Notification.user_id == current_user.id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Notification not found")
    item.is_read = True
    db.commit()
    return {"message": "Notification marked as read"}


@router.patch("/read-all")
def mark_all_read(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    db.query(Notification).filter(Notification.user_id == current_user.id, Notification.is_read.is_(False)).update({"is_read": True})
    db.commit()
    return {"message": "All notifications marked as read"}
