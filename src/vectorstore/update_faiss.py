from langchain_core.documents import Document

from src.ingestion.text_splitter import split_documents

from src.vectorstore.faiss_store import (
    load_vector_store
)

from src.embeddings.embedder import (
    get_embedding_model
)


def update_vector_store(
    text,
    filename
):

    embeddings = get_embedding_model()

    vector_db = load_vector_store(
        embeddings
    )

    document = Document(
        page_content=text,
        metadata={
            "filename": filename
        }
    )

    chunks = split_documents(
        [document]
    )

    vector_db.add_documents(
        chunks
    )

    vector_db.save_local(
        "vector_db/faiss_index"
    )

    return True