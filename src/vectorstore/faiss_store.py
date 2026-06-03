from langchain_community.vectorstores import FAISS
import os

DB_PATH = "vector_db/faiss_index"


def create_vector_store(chunks, embeddings):

    vector_db = FAISS.from_documents(
        documents=chunks,
        embedding=embeddings
    )

    vector_db.save_local(DB_PATH)

    return vector_db


def load_vector_store(embeddings):

    if os.path.exists(DB_PATH):

        return FAISS.load_local(
            DB_PATH,
            embeddings,
            allow_dangerous_deserialization=True
        )

    return None