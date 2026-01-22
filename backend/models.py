from pydantic import BaseModel, Field, field_validator
from typing import Optional, List
from datetime import datetime
import uuid
import re


class AppointmentCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., min_length=10, max_length=15)
    email: Optional[str] = None
    service: str
    date: str
    time: Optional[str] = None
    message: Optional[str] = None
    is_emergency: bool = False

    @field_validator('phone')
    @classmethod
    def validate_phone(cls, v):
        # Remove non-digits and check if valid Indian phone
        digits = re.sub(r'\D', '', v)
        if len(digits) < 10:
            raise ValueError('Phone number must have at least 10 digits')
        return v

    @field_validator('email')
    @classmethod
    def validate_email(cls, v):
        if v and '@' not in v:
            raise ValueError('Invalid email format')
        return v


class Appointment(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    service: str
    date: str
    time: Optional[str] = None
    message: Optional[str] = None
    is_emergency: bool = False
    status: str = "pending"  # pending, confirmed, completed, cancelled
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class AppointmentResponse(BaseModel):
    id: str
    name: str
    phone: str
    email: Optional[str]
    service: str
    date: str
    time: Optional[str]
    message: Optional[str]
    is_emergency: bool
    status: str
    created_at: datetime


class ContactMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    message: str
    created_at: datetime = Field(default_factory=datetime.utcnow)


class ContactMessageCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    phone: str = Field(..., min_length=10, max_length=15)
    email: Optional[str] = None
    message: str = Field(..., min_length=5, max_length=1000)
