from sqlalchemy import text
from app.database.connection import engine
from app.models.user import User
from app.database.base import Base

print("Creating tables...")
Base.metadata.create_all(bind=engine)
with engine.begin() as connection:
    connection.execute(
        text("ALTER TABLE users ALTER COLUMN password_hash TYPE TEXT")
    )
print("Database tables created successfully!")
