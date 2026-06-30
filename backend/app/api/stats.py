from fastapi import APIRouter, HTTPException, status
from app.utils.response_utils import success_response

router = APIRouter(prefix="/stats", tags=["stats"])

@router.get("")
def get_global_stats():
    try:
        from supabase import create_client
        from app.config import settings
        client = create_client(settings.SUPABASE_URL, settings.SUPABASE_SERVICE_ROLE_KEY)
        
        # Get total issues
        issues_res = client.table("issues").select("status").execute()
        issues = issues_res.data
        total_issues = len(issues)
        resolved_issues = len([i for i in issues if i["status"] == "resolved"])
        
        # Get total users
        users_res = client.table("profiles").select("id", count="exact").limit(1).execute()
        total_users = users_res.count if users_res.count else 0
        
        return success_response(data={
            "total_issues": total_issues,
            "resolved_issues": resolved_issues,
            "total_users": total_users,
            "resolved_percentage": int((resolved_issues / total_issues * 100) if total_issues > 0 else 0)
        })
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
