from app.schemas.user import UserCreate, UserResponse
from app.database.dependencies import get_db   
from app.services.user_service import create_user

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

router=APIRouter(
    prefix="/api/users",
    tags=["users"]
    
)
@router.post("",response_model=UserResponse,status_code=201)
def create_new_user(user_data:UserCreate,db:Session=Depends(get_db)):
    user=create_user(db,user_data)
    return user

 