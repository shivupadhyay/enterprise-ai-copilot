from datetime import datetime, timedelta,timezone
import os
import jwt
from dotenv import load_dotenv

load_dotenv()
SECRET_KEY = os.getenv("JWT_SECRET_KEY")
ALGORITHM = os.getenv("JWT_ALGORITHM")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES","30"))

def create_access_token(user_id:int):
    expires_at=datetime.now(timezone.utc)+timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    payload={"sub":str(user_id),"exp":expires_at}
    return jwt.encode(payload,SECRET_KEY,algorithm=ALGORITHM)

def verify_access_token(token:str):
    try:
        payload=jwt.decode(token,SECRET_KEY,algorithms=[ALGORITHM],options={"require":["sub","exp"]})
        user_id=payload.get("sub")
        if not isinstance(user_id,str) or not user_id.isdigit():
            return None
        return int(user_id)
    except jwt.InvalidTokenError:
        return None