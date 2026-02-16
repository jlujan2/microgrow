from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql+psycopg2://microgrow:microgrow@db:5432/microgrow"
    CORS_ORIGINS: str = "http://localhost:5173"

settings = Settings()
