from fastapi import APIRouter
import os

router = APIRouter()

UPLOAD_FOLDER = "uploads"


@router.get("/documents")
def get_documents():

    files = []

    if os.path.exists(UPLOAD_FOLDER):
        files = os.listdir(UPLOAD_FOLDER)

    return {
        "documents": files
    }