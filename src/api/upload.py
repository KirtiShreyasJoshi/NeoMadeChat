from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File

import os
import shutil

from src.ingestion.docx_loader import load_docx
from src.vectorstore.update_faiss import update_vector_store

router = APIRouter()


@router.post("/upload")
async def upload_document(
    file: UploadFile = File(...)
):

    upload_dir = "uploads"

    os.makedirs(
        upload_dir,
        exist_ok=True
    )

    file_path = os.path.join(
        upload_dir,
        file.filename
    )

    with open(file_path, "wb") as buffer:

        shutil.copyfileobj(
            file.file,
            buffer
        )

    # Process DOCX

    if file.filename.endswith(".docx"):

        text = load_docx(
            file_path
        )

        update_vector_store(
            text,
            file.filename
        )

    return {
        "message": "File uploaded and indexed successfully",
        "filename": file.filename
    }