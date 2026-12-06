
from sqlalchemy import Column, Integer, String, Boolean, DateTime, func
from app.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)

    # Personal Information
    full_name = Column(String(100), nullable=False)
    email = Column(String(150), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)

    phone = Column(String(20), nullable=True)
    location = Column(String(150), nullable=True)

    # Farm Information
    farm_name = Column(String(150), nullable=True)
    farm_size = Column(String(50), nullable=True)
    primary_crop = Column(String(100), nullable=True)
    farming_experience = Column(String(50), nullable=True)

    # Account Information
    is_active = Column(Boolean, default=True, nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )
