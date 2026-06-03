from src.ingestion.document_loader import load_documents
from src.ingestion.text_splitter import split_documents
from src.embeddings.embedder import get_embedding_model

from src.vectorstore.faiss_store import (
    create_vector_store,
    load_vector_store
)

from src.chatbot.rag_chatbot import get_llm


def initialize_rag():

    documents = load_documents()

    chunks = split_documents(documents)

    embeddings = get_embedding_model()

    vector_db = load_vector_store(
        embeddings
    )

    if vector_db is None:

        vector_db = create_vector_store(
            chunks,
            embeddings
        )

    llm = get_llm()

    return vector_db, llm