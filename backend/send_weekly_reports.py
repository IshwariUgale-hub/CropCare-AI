"""Run this script once a week using Windows Task Scheduler."""
from datetime import datetime, timedelta

from app.database import SessionLocal
from app.models.user import User
from app.models.settings import UserSettings
from app.models.detection import DetectionHistory
from app.services.email_service import send_email_notification


def main():
    db = SessionLocal()
    try:
        cutoff = datetime.now() - timedelta(days=7)
        recipients = (
            db.query(User, UserSettings)
            .join(UserSettings, UserSettings.user_id == User.id)
            .filter(User.is_active.is_(True))
            .filter(UserSettings.weekly_reports.is_(True))
            .filter(UserSettings.email_notifications.is_(True))
            .all()
        )

        for user, preferences in recipients:
            records = (
                db.query(DetectionHistory)
                .filter(DetectionHistory.user_id == user.id)
                .filter(DetectionHistory.created_at >= cutoff)
                .all()
            )
            healthy = sum(1 for item in records if item.status == "Healthy")
            diseased = len(records) - healthy
            average = (sum(item.confidence for item in records) / len(records)) if records else 0
            body = (
                f"Hello {user.full_name},\n\n"
                "Here is your CropCare AI summary for the last 7 days.\n\n"
                f"Total detections: {len(records)}\n"
                f"Healthy results: {healthy}\n"
                f"Disease detections: {diseased}\n"
                f"Average model confidence: {average:.1f}%\n\n"
                "Please review individual results in your CropCare AI dashboard."
            )
            send_email_notification(user.email, "Your CropCare AI weekly report", body)
    finally:
        db.close()


if __name__ == "__main__":
    main()
