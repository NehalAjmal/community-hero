from fastapi import APIRouter, HTTPException, status, Depends
from app.utils.response_utils import success_response
from app.dependencies import get_current_user

router = APIRouter(prefix="/users", tags=["users"])

@router.get("/leaderboard")
def get_leaderboard():
    try:
        from supabase import create_client
        from app.config import settings
        client = create_client(settings.SUPABASE_URL, settings.SUPABASE_SERVICE_ROLE_KEY)
        
        # Get top 20 users by points
        response = client.table("profiles").select("id, username, full_name, avatar_url, points, reports_count, verifications_count").order("points", desc=True).limit(20).execute()
        return success_response(data=response.data)
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))

@router.get("/me/points")
def get_my_points(current_user: dict = Depends(get_current_user)):
    try:
        from supabase import create_client
        from app.config import settings
        client = create_client(settings.SUPABASE_URL, settings.SUPABASE_SERVICE_ROLE_KEY)
        
        response = client.table("point_transactions").select("*").eq("user_id", current_user["id"]).order("created_at", desc=True).limit(10).execute()
        return success_response(data=response.data)
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))
