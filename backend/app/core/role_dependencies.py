from fastapi import Depends, HTTPException
from app.core.auth_dependencies import get_current_user
from app.models.user import User


def require_roles(*allowed_roles:str):
    def check_role(current_user: User = Depends(get_current_user)):
        if current_user.role not in allowed_roles:
            raise HTTPException(status_code=403, detail="You do not have permission to access this resource")
        return current_user
    return check_role