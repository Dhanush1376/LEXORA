# ⚖️ LEXORA | AI Legal Assistant

LEXORA is a billion-dollar, next-generation AI-powered legal RAG assistant ecosystem. It is designed to analyze uploaded case documents, retrieve relevant constitutional laws, sections, and judgments, and provide intelligent legal insights, summaries, and next-step guidance through a premium, modern conversational interface.

## 🌟 Key Features
- **Smart Case Dashboard**: Manage, track, and analyze all your active legal cases.
- **RAG Retrieval Engine**: Highly accurate legal insights grounded in real case laws and constitution.
- **Legal Knowledge Hub**: Search across indexed penal codes, acts, and judgments instantly.
- **AI Chat Environment**: Interactive conversations with your documents with contextual memory.
- **Premium UX**: Ultra-minimal, secure, and fast UI built with modern glassmorphism.

## 🏗️ Architecture
- **Frontend**: Next.js 15, React, Tailwind CSS v4, Framer Motion.
- **Backend**: Python, FastAPI, LangChain, ChromaDB.

## 🚀 Getting Started

### 1. Run the Backend
```bash
cd backend
python -m venv venv
# Activate virtual environment
.\venv\Scripts\Activate.ps1   # (Windows)
source venv/bin/activate      # (Mac/Linux)

pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 2. Run the Frontend
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.
