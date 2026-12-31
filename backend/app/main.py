from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes.users import router as user_router
from app.api.routes.auth import router as auth_router
from app.api.routes.admin import router as admin_router
from app.api.routes.chat import router as chat_router

app=FastAPI()
app.include_router(user_router)
app.include_router(auth_router)
app.include_router(admin_router)
app.include_router(chat_router)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    )

@app.get("/")
def home():
    return {"message": "enterprise ai copilot backend is running"}

@app.get('/api/health')
def health_check():
    return{
        "status": "healthy",
        "message": "Backend is connected"
    }