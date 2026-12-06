
from fastapi import FastAPI

from app.database import engine, Base
from app.models.user import User
from app.models.settings import UserSettings
from app.models.detection import DetectionHistory
from app.models.notification import Notification
from app.routes.auth import router as auth_router
from app.routes.profile import router as profile_router
from app.routes.settings import router as settings_router
from app.routes.detection import router as detection_router
from app.routes.history import router as history_router
from app.routes.statistics import router as statistics_router
from app.routes.weather import router as weather_router
from app.routes.notifications import router as notifications_router

from fastapi.middleware.cors import CORSMiddleware


from pathlib import Path
from fastapi.staticfiles import StaticFiles




app = FastAPI(
    title="CropCare-AI API",
    description="Backend API for AI-powered crop disease detection and smart farming.",
    version="1.0.0"
)



BASE_DIR = Path(__file__).resolve().parents[2]
UPLOADS_DIR = BASE_DIR / "backend" / "uploads"

UPLOADS_DIR.mkdir(parents=True, exist_ok=True)

app.mount(
    "/uploads",
    StaticFiles(directory=UPLOADS_DIR),
    name="uploads"
)



app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(auth_router)
app.include_router(profile_router)
app.include_router(settings_router)
app.include_router(detection_router)
app.include_router(history_router)
app.include_router(statistics_router)
app.include_router(weather_router)
app.include_router(notifications_router)


# Create database tables
Base.metadata.create_all(bind=engine)


@app.get("/")
def home():
    return {
        "message": "Welcome to CropCare-AI Backend!",
        "status": "Running",
        "application": "CropCare-AI"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "message": "CropCare-AI backend is working successfully."
    }
