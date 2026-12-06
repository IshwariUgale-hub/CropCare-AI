
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.user import User
from app.utils.dependencies import get_current_user

router = APIRouter(prefix="/profile", tags=["Profile"])


@router.get("/")
def get_profile(
    current_user: User = Depends(get_current_user)
):
    return {
        "id": current_user.id,
        "full_name": current_user.full_name,
        "email": current_user.email,
        "phone": current_user.phone,
        "location": current_user.location,
        "farm_name": current_user.farm_name,
        "farm_size": current_user.farm_size,
        "primary_crop": current_user.primary_crop,
        "farming_experience": current_user.farming_experience,
        "created_at": current_user.created_at
    }


@router.put("/")
def update_profile(
    data: dict,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    allowed_fields = [
        "full_name",
        "phone",
        "location",
        "farm_name",
        "farm_size",
        "primary_crop",
        "farming_experience"
    ]

    for field, value in data.items():
        if field not in allowed_fields:
            raise HTTPException(
                status_code=400,
                detail=f"Field '{field}' cannot be updated"
            )

        if isinstance(value, str):
            value = value.strip()

        setattr(current_user, field, value)

    db.commit()
    db.refresh(current_user)

    return {
        "message": "Profile updated successfully",
        "profile": {
            "id": current_user.id,
            "full_name": current_user.full_name,
            "email": current_user.email,
            "phone": current_user.phone,
            "location": current_user.location,
            "farm_name": current_user.farm_name,
            "farm_size": current_user.farm_size,
            "primary_crop": current_user.primary_crop,
            "farming_experience": current_user.farming_experience
        }
    }
