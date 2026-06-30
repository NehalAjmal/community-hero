from app.services.supabase import supabase
from app.models.auth import RegisterRequest, LoginRequest
from fastapi import HTTPException, status
from supabase import create_client
from app.config import settings

def register_user(req: RegisterRequest):
    try:
        # Create user with admin API
        response = supabase.auth.admin.create_user({
            "email": req.email,
            "password": req.password,
            "email_confirm": True,
            "user_metadata": {
                "username": req.username,
                "full_name": req.full_name,
                "city": req.city
            }
        })
        
        # Log in using a local ANON client so we don't pollute the global service_role client
        local_client = create_client(settings.SUPABASE_URL, settings.SUPABASE_ANON_KEY)
        auth_response = local_client.auth.sign_in_with_password({
            "email": req.email,
            "password": req.password
        })
        
        # Fetch the profile using the unpolluted global service_role client
        profile_response = supabase.table("profiles").select("*").eq("id", auth_response.user.id).single().execute()
        
        return {
            "token": auth_response.session.access_token,
            "user": profile_response.data
        }
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(e))

def login_user(req: LoginRequest):
    try:
        # Log in using a local ANON client
        local_client = create_client(settings.SUPABASE_URL, settings.SUPABASE_ANON_KEY)
        auth_response = local_client.auth.sign_in_with_password({
            "email": req.email,
            "password": req.password
        })
        
        # Fetch the profile using the unpolluted global service_role client
        profile_response = supabase.table("profiles").select("*").eq("id", auth_response.user.id).single().execute()
        
        return {
            "token": auth_response.session.access_token,
            "user": profile_response.data
        }
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid credentials")
