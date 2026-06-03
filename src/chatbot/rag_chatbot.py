from langchain_openai import ChatOpenAI


def get_llm():

    llm = ChatOpenAI(
        model="gpt-4o",
        temperature=0
    )

    return llm


def generate_answer(llm, query, retrieved_docs):

    context = "\n\n".join(
        [
            f"Source: {doc.metadata.get('filename', 'Unknown')}\n{doc.page_content}"
            for doc, score in retrieved_docs
        ]
    )

    prompt = f"""
You are an expert Healthcare AI Assistant.

Carefully read the provided medical records and answer the user's question.

Rules:
1. Use ONLY the information present in the context.
2. If the answer exists in the context, provide it clearly.
3. Mention important medical values exactly as written.
4. Only say "I could not find the information in the medical records."
   if the answer truly does not exist anywhere in the context.

Medical Records:

{context}

Question:
{query}

Answer:
"""

    response = llm.invoke(prompt)

    return response.content