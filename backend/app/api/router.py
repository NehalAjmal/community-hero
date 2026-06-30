from fastapi import APIRouter
from app.api import auth, upload, issues, users, stats

api_router = APIRouter()
api_router.include_router(auth.router)
api_router.include_router(upload.router)
api_router.include_router(issues.router)
api_router.include_router(users.router)
api_router.include_router(stats.router)
