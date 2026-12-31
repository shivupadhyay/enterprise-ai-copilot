from app.models.user import User
from app.schemas.user import UserCreate
from pwdlib  import PasswordHash


password_hash=PasswordHash.recommended()


def create_user(db,user_data:UserCreate):
    # check wether email is already registered
    existing_user=db.query(User).filter(User.email==user_data.email).first()
    if existing_user:
        raise ValueError("Email already registered") 
    hashed_password = password_hash.hash(user_data.password)
    user=User(name=user_data.name,email=user_data.email,password_hash=hashed_password)
    db.add(user)
    try:       
        db.commit()   
    except Exception as e:
        db.rollback()
        raise e
    db.refresh(user)
    return user