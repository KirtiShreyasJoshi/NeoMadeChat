import os
from langchain_core.documents import Document


def load_documents(data_folder="data"):
    documents = []

    for root, dirs, files in os.walk(data_folder):
        for file in files:

            if file.endswith(".txt"):

                file_path = os.path.join(root, file)

                with open(file_path, "r", encoding="utf-8") as f:
                    text = f.read()

                documents.append(
                    Document(
                        page_content=text,
                       metadata={
    "source": file_path,
    "filename": file
}
                    )
                )

    return documents