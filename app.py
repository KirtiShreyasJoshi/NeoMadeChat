from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from src.api.routes import (
    router,
    set_dependencies
)

from src.api.upload import router as upload_router
from src.api.documents import router as docs_router

from src.api.startup import initialize_rag

app = FastAPI(
    title="NeoMed Chat API"
)

# CORS

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize RAG

vector_db, llm = initialize_rag()

# Pass dependencies

set_dependencies(
    vector_db,
    llm
)

# Register Routes

app.include_router(router)

app.include_router(upload_router)

app.include_router(docs_router)