from fastapi import APIRouter

from src.api.schemas import (
    ChatRequest,
    ChatResponse
)

from src.retriever.retriever import retrieve_documents
from src.chatbot.rag_chatbot import generate_answer

router = APIRouter()

vector_db = None
llm = None


def set_dependencies(vdb, language_model):
    global vector_db
    global llm

    vector_db = vdb
    llm = language_model


@router.get("/health")
def health_check():

    return {
        "status": "healthy"
    }


@router.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):

    results = retrieve_documents(
        vector_db,
        request.question
    )

    answer = generate_answer(
        llm,
        request.question,
        results
    )

    # Show only the top source

    top_doc, top_score = results[0]

    sources = [
        top_doc.metadata.get(
            "filename",
            "Unknown"
        )
    ]

    return ChatResponse(
        answer=answer,
        sources=sources
    )