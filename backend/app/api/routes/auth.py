from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.schemas.user import  UserResponse
from app.database.dependencies import get_db
from app.schemas.auth import LoginRequest, TokenResponse
from app.services.auth_service import authenticate_user
from app.core.security import create_access_token
from app.core.auth_dependencies import get_current_user
from app.models.user import User
from app.schemas.user import UserResponse


router=APIRouter(prefix='/api/auth',tags=['auth'])

@router.post('/login',response_model=TokenResponse)
def login(login_data:LoginRequest,db:Session=Depends(get_db)):
    user=authenticate_user(db,login_data)
    if not user:
        raise HTTPException(status_code=401,detail="Invalid email or password")
    access_token=create_access_token(user.id)
    return {"access_token": access_token, "token_type": "bearer"}

@router.get('/me',response_model=UserResponse)
def get_current_user(current_user: UserResponse = Depends(get_current_user)):
    return current_user
