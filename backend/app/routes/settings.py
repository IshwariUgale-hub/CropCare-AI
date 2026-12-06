from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.models.settings import UserSettings
from app.utils.dependencies import get_current_user

router = APIRouter(prefix="/settings", tags=["Settings"])


def get_or_create_settings(user_id: int, db: Session):
    settings = db.query(UserSettings).filter(UserSettings.user_id == user_id).first()
    if not settings:
        settings = UserSettings(user_id=user_id)
        db.add(settings)
        db.commit()
        db.refresh(settings)
    return settings


def settings_response(settings):
    return {
        "theme": settings.theme or "Light",
        "language": settings.language or "English",
        "dateFormat": settings.date_format or "DD/MM/YYYY",
        "emailNotifications": bool(settings.email_notifications),
        "diseaseAlerts": bool(settings.disease_alerts),
        "weatherAlerts": bool(settings.weather_alerts),
        "weeklyReports": bool(settings.weekly_reports),
        "appUpdates": bool(settings.app_updates),
        "confidence": int(settings.confidence or 70),
    }


@router.get("/")
def get_settings(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return settings_response(get_or_create_settings(current_user.id, db))


@router.put("/")
def update_settings(data: dict, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    settings = get_or_create_settings(current_user.id, db)
    field_mapping = {
        "theme": "theme", "language": "language", "dateFormat": "date_format",
        "emailNotifications": "email_notifications", "diseaseAlerts": "disease_alerts",
        "weatherAlerts": "weather_alerts", "weeklyReports": "weekly_reports",
        "appUpdates": "app_updates", "confidence": "confidence",
    }

    for key, value in data.items():
        if key not in field_mapping:
            raise HTTPException(status_code=400, detail=f"Invalid settings field: {key}")
        if key in {"emailNotifications", "diseaseAlerts", "weatherAlerts", "weeklyReports", "appUpdates"} and not isinstance(value, bool):
            raise HTTPException(status_code=400, detail=f"{key} must be a boolean")
        if key == "theme" and value not in {"Light", "Dark", "System"}:
            raise HTTPException(status_code=400, detail="Theme must be Light, Dark or System")
        if key == "language" and value not in {"English", "Hindi", "Marathi"}:
            raise HTTPException(status_code=400, detail="Unsupported language")
        if key == "dateFormat" and value not in {"DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"}:
            raise HTTPException(status_code=400, detail="Unsupported date format")
        if key == "confidence":
            if isinstance(value, bool) or not isinstance(value, int) or not 50 <= value <= 95 or value % 5 != 0:
                raise HTTPException(status_code=400, detail="Confidence must be between 50 and 95 in steps of 5")
        setattr(settings, field_mapping[key], value)

    db.commit()
    db.refresh(settings)
    return {"message": "Settings updated successfully", "settings": settings_response(settings)}
