from fastapi import APIRouter
from app.api.routes.crops import router as crops_router
from app.api.routes.grows import router as grows_router

api_router = APIRouter()
api_router.include_router(crops_router)
api_router.include_router(grows_router)
