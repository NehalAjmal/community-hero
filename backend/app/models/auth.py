from pydantic import BaseModel, EmailStr
from typing import Optional

class RegisterRequest(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    username: str
    city: Optional[str] = None

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class Profile(BaseModel):
    id: str
    username: str
    full_name: str
    city: Optional[str] = None
    avatar_url: Optional[str] = None
    points: int
    reports_count: int
    verifications_count: int

class AuthResponse(BaseModel):
    token: str
    user: Profile
