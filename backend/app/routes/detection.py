
from pathlib import Path
from uuid import uuid4

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from sqlalchemy.orm import Session
from PIL import Image, UnidentifiedImageError

from app.database import get_db
from app.models.user import User
from app.models.detection import DetectionHistory
from app.utils.dependencies import get_current_user
from app.services.prediction_service import predict_disease

from app.services.gradcam_service import generate_gradcam


router = APIRouter(prefix="/detection", tags=["Disease Detection"])

BASE_DIR = Path(__file__).resolve().parents[3]
BACKEND_DIR = BASE_DIR / "backend"

UPLOAD_DIR = BACKEND_DIR / "uploads" / "detections"

UPLOAD_DIR.mkdir(parents=True, exist_ok=True)


@router.post("/predict")
def detect_disease(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    allowed_types = ["image/jpeg", "image/png", "image/webp"]

    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail="Only JPG, PNG and WEBP images are supported."
        )

    image_id = f"{uuid4().hex}.jpg"
    image_path = UPLOAD_DIR / image_id

    try:
        image_bytes = file.file.read()

        if len(image_bytes) > 10 * 1024 * 1024:
            raise HTTPException(
                status_code=413,
                detail="Image must be smaller than 10 MB."
            )

        # Validate image content
        from io import BytesIO

        with Image.open(BytesIO(image_bytes)) as image:
            image.verify()

        # Save the uploaded image as JPEG
        with Image.open(BytesIO(image_bytes)) as image:
            image.convert("RGB").save(image_path, format="JPEG")

        result = predict_disease(image_path)
        heatmap_path = generate_gradcam(image_path)

        history = DetectionHistory(
         user_id=current_user.id,
         crop_name=result["crop_name"],
         disease_name=result["disease"],
         confidence=result["confidence"],
         image_path=str(image_path.relative_to(BASE_DIR)),
         heatmap_path=heatmap_path,
         status=result["status"]
      )

        db.add(history)
        db.commit()
        db.refresh(history)

        return {
    "message": "Disease detection completed successfully",
    "detection_id": history.id,
    **result,
    "heatmap_path": heatmap_path,
    "heatmap_url": f"/uploads/heatmaps/{Path(heatmap_path).name}",
    "image_url": f"/uploads/detections/{image_path.name}"
    }
    except HTTPException:
        raise

    except (UnidentifiedImageError, OSError):
        raise HTTPException(
            status_code=400,
            detail="Invalid or corrupted image."
        )

    except Exception:
        db.rollback()

        if image_path.exists():
            image_path.unlink()

        raise HTTPException(
            status_code=500,
            detail="Disease detection failed. Please try again."
        )

    finally:
        file.file.close()
