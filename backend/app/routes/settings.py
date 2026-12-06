
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.models.settings import UserSettings
from app.utils.dependencies import get_current_user

router = APIRouter(prefix="/settings", tags=["Settings"])


def get_or_create_settings(user_id: int, db: Session):
    settings = db.query(UserSettings).filter(
        UserSettings.user_id == user_id
    ).first()

    if not settings:
        settings = UserSettings(user_id=user_id)
        db.add(settings)
        db.commit()
        db.refresh(settings)

    return settings


def settings_response(settings):
    return {
        "theme": settings.theme,
        "language": settings.language,
        "dateFormat": settings.date_format,
        "diseaseAlerts": settings.disease_alerts,
        "weatherAlerts": settings.weather_alerts,
        "weeklyReports": settings.weekly_reports,
        "appUpdates": settings.app_updates,
        "confidence": settings.confidence
    }


@router.get("/")
def get_settings(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    settings = get_or_create_settings(current_user.id, db)
    return settings_response(settings)


@router.put("/")
def update_settings(
    data: dict,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    settings = get_or_create_settings(current_user.id, db)

    field_mapping = {
        "theme": "theme",
        "language": "language",
        "dateFormat": "date_format",
        "diseaseAlerts": "disease_alerts",
        "weatherAlerts": "weather_alerts",
        "weeklyReports": "weekly_reports",
        "appUpdates": "app_updates",
        "confidence": "confidence"
    }

    for key, value in data.items():
        if key not in field_mapping:
            raise HTTPException(
                status_code=400,
                detail=f"Invalid settings field: {key}"
            )

        if key in [
            "diseaseAlerts",
            "weatherAlerts",
            "weeklyReports",
            "appUpdates"
        ] and not isinstance(value, bool):
            raise HTTPException(
                status_code=400,
                detail=f"{key} must be a boolean"
            )

        if key == "confidence":
            if isinstance(value, bool) or not isinstance(value, int) or not 50 <= value <= 95 or value % 5 != 0:
                raise HTTPException(
                    status_code=400,
                    detail="Confidence must be between 50 and 95 in steps of 5"
                )

        setattr(settings, field_mapping[key], value)

    db.commit()
    db.refresh(settings)

    return {
        "message": "Settings updated successfully",
        "settings": settings_response(settings)
    }
