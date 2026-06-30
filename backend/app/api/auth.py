from fastapi import APIRouter, Depends
from app.models.auth import RegisterRequest, LoginRequest
from app.services.auth_service import register_user, login_user
from app.utils.response_utils import success_response
from app.dependencies import get_current_user

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/register")
def register(req: RegisterRequest):
    data = register_user(req)
    return success_response(data=data, message="User registered successfully")

@router.post("/login")
def login(req: LoginRequest):
    data = login_user(req)
    return success_response(data=data, message="Login successful")
