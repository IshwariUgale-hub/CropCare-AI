
from sqlalchemy import Column, Integer, Boolean, String, ForeignKey
from sqlalchemy.orm import relationship

from app.database import Base


class UserSettings(Base):
    __tablename__ = "user_settings"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        unique=True,
        nullable=False
    )

    # General preferences
    theme = Column(String(20), default="Light")
    language = Column(String(30), default="English")
    date_format = Column(String(20), default="DD/MM/YYYY")

    # Notification preferences
    email_notifications = Column(Boolean, default=True)
    disease_alerts = Column(Boolean, default=True)
    weather_alerts = Column(Boolean, default=True)
    weekly_reports = Column(Boolean, default=False)
    app_updates = Column(Boolean, default=True)

    # Detection preferences
    confidence = Column(Integer, default=70)

    user = relationship("User", backref="settings")
