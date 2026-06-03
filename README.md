# 🏥 NeoMed AI – Healthcare RAG Assistant

NeoMed AI is an end-to-end Healthcare Retrieval-Augmented Generation (RAG) application that allows users to upload medical documents and ask natural language questions about patient records. The system retrieves relevant medical information from uploaded documents using semantic search and generates accurate, source-cited responses using GPT-4o.

---

# 🚀 Features

* Upload Medical Documents (.docx, .pdf, .txt)
* Automatic Document Indexing
* FAISS Vector Database
* OpenAI Embeddings
* GPT-4o Powered Question Answering
* Source Citation Support
* React Frontend Dashboard
* FastAPI Backend APIs
* Dockerized Deployment
* AWS EC2 Hosting

---

# 🏗️ Architecture

User
↓
React Frontend
↓
FastAPI Backend
↓
RAG Pipeline
↓
FAISS Vector Database
↓
OpenAI GPT-4o
↓
Response with Sources

---

# 🛠️ Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS
* Axios

### Backend

* FastAPI
* Python

### AI / GenAI

* OpenAI GPT-4o
* OpenAI Embeddings
* LangChain
* FAISS

### DevOps

* Docker
* Docker Hub
* AWS EC2

---

# 📂 Project Structure

NeoMedChat/

├── app.py

├── requirements.txt

├── Dockerfile

├── uploads/

├── vector_db/

├── src/

│   ├── api/

│   ├── chatbot/

│   ├── embeddings/

│   ├── ingestion/

│   ├── retriever/

│   └── vectorstore/

│

└── frontend/

```
├── src/

├── Dockerfile

└── package.json
```

---

# 🔄 Application Flow

### Step 1: Upload Medical Document

User uploads a medical document through the React frontend.

Supported formats:

* DOCX
* PDF
* TXT

---

### Step 2: Document Processing

Backend receives the document.

The document is:

* Loaded
* Parsed
* Split into chunks

using LangChain document loaders and text splitters.

---

### Step 3: Embedding Generation

Each chunk is converted into vector embeddings using:

OpenAI Embeddings

---

### Step 4: Vector Storage

Generated embeddings are stored inside:

FAISS Vector Database

---

### Step 5: User Question

User asks a question such as:

"What is the diagnosis of patient C1001?"

---

### Step 6: Retrieval

Relevant document chunks are retrieved using:

Similarity Search

from FAISS.

---

### Step 7: Answer Generation

Retrieved context is sent to:

GPT-4o

along with the user question.

The model generates an answer strictly based on retrieved context.

---

### Step 8: Source Citation

The filename of the most relevant document is returned along with the answer.

Example:

Answer:
Coronary Artery Disease and Hypertension.

Source:
Cardiology_Patient_Report.docx

---

# ⚙️ Local Setup

## Clone Repository

git clone https://github.com/KirtiShreyasJoshi/NeoMadeChat.git

cd NeoMadeChat

---

## Create Virtual Environment

python -m venv venv

### Windows

venv\Scripts\activate

---

## Install Dependencies

pip install -r requirements.txt

---

## Create .env File

Create a file named:

.env

Add:

OPENAI_API_KEY=your_openai_api_key

---

# ▶️ Run Backend

uvicorn app:app --reload

Backend URL:

http://127.0.0.1:8000

Swagger Docs:

http://127.0.0.1:8000/docs

---

# ▶️ Run Frontend

cd frontend

npm install

npm run dev

Frontend URL:

http://localhost:5173

---

# 🐳 Docker Execution

## Build Backend Image

docker build -t neomed-chat .

---

## Run Backend Container

docker run -p 8000:8000 --env-file .env neomed-chat

---

## Frontend Build

cd frontend

docker build -t neomed-frontend .

---

## Run Frontend Container

docker run -p 80:80 neomed-frontend

---

# ☁️ AWS Deployment

### Backend

* Docker Image pushed to Docker Hub
* Pulled on AWS EC2
* FastAPI exposed on Port 8000

### Frontend

* React build served using Nginx
* Exposed on Port 80

---

# 📸 Example Questions

* What is the diagnosis of patient C1001?
* Who is the attending cardiologist?
* What were the CT scan findings?
* Who was the surgeon?
* Which patient has hypertension?

---

# 👨‍💻 Author

Kirti Shreyas Joshi

Healthcare RAG Assistant built using React, FastAPI, OpenAI GPT-4o, FAISS, Docker, and AWS.
