from fastapi import APIRouter, Depends
from app.core.role_dependencies import require_roles
from app.core.auth_dependencies import get_current_user
from app.models.user import User

router = APIRouter(
    prefix="/api/admin",tags=["admin"]
)
@router.get("/dashboard")
def admin_dashboard(current_user: User = Depends(require_roles("admin"))):
    return {"message": f"Welcome to the admin dashboard, {current_user.email}!"}

@router.get("/management")
def management_dashboard(current_user: User = Depends(require_roles("admin", "manager"))):
    return {"message": f"Welcome to the management dashboard, {current_user.email}!"," role": current_user.role}