def retrieve_documents(vector_db, query, k=5):

    results = vector_db.similarity_search_with_score(
    query=query,
    k=5
)

    return results