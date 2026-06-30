from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from typing import List, Optional
from app.dependencies import get_current_user
from app.services.supabase import supabase
from app.utils.response_utils import success_response

router = APIRouter(prefix="/issues", tags=["issues"])

class CreateIssueRequest(BaseModel):
    title: str
    description: str
    category: str
    severity: str
    image_urls: List[str]
    location_lat: float
    location_lng: float
    location_address: Optional[str] = None
    ai_confidence: Optional[float] = None

@router.post("")
def create_issue(req: CreateIssueRequest, current_user: dict = Depends(get_current_user)):
    try:
        from supabase import create_client
        from app.config import settings
        
        data = req.model_dump()
        data["reporter_id"] = current_user["id"]
        
        # Create fresh client to bypass RLS
        client = create_client(settings.SUPABASE_URL, settings.SUPABASE_SERVICE_ROLE_KEY)
        response = client.table("issues").insert(data).execute()
        return success_response(data=response.data[0], message="Issue reported successfully", status_code=status.HTTP_201_CREATED)
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))

@router.get("")
def get_issues():
    try:
        from supabase import create_client
        from app.config import settings
        client = create_client(settings.SUPABASE_URL, settings.SUPABASE_SERVICE_ROLE_KEY)
        response = client.table("issues").select("*, profiles!issues_reporter_id_fkey(username, avatar_url)").order("created_at", desc=True).execute()
        return success_response(data=response.data)
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))

@router.get("/{issue_id}")
def get_issue(issue_id: str):
    try:
        from supabase import create_client
        from app.config import settings
        client = create_client(settings.SUPABASE_URL, settings.SUPABASE_SERVICE_ROLE_KEY)
        
        response = client.table("issues").select("*, profiles!issues_reporter_id_fkey(username, avatar_url, points)").eq("id", issue_id).single().execute()
        return success_response(data=response.data)
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Issue not found")

@router.post("/{issue_id}/verify")
def verify_issue(issue_id: str, current_user: dict = Depends(get_current_user)):
    try:
        from supabase import create_client
        from app.config import settings
        
        client = create_client(settings.SUPABASE_URL, settings.SUPABASE_SERVICE_ROLE_KEY)
        
        # Check if already verified by this user
        existing = client.table("verifications").select("*").eq("issue_id", issue_id).eq("user_id", current_user["id"]).execute()
        if len(existing.data) > 0:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="You have already verified this issue")
            
        # Create verification
        client.table("verifications").insert({
            "issue_id": issue_id,
            "user_id": current_user["id"]
        }).execute()
        
        return success_response(data=None, message="Issue verified successfully! You earned points.")
    except HTTPException as he:
        raise he
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))
