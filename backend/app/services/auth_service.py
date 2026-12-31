from sqlalchemy.orm import Session
from pwdlib import PasswordHash
from app.models.user import User
from app.schemas.auth import LoginRequest

password_hash = PasswordHash.recommended()

def authenticate_user(db: Session, login_data: LoginRequest):
    user = db.query(User).filter(User.email == login_data.email).first()
    if not user:
        return None
    if not password_hash.verify(login_data.password, user.password_hash):
        return None
    return user