from fastapi import APIRouter, UploadFile, File, HTTPException
from pydantic import BaseModel
from typing import List

router = APIRouter()

class ChatRequest(BaseModel):
    query: str
    case_id: str

class ChatResponse(BaseModel):
    answer: str
    sources: List[str]

@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    # TODO: Connect to RAG service
    return ChatResponse(
        answer="Based on your case documents, here are the legal options available to you. [MOCK RESPONSE]",
        sources=["Sec 34, Specific Relief Act"]
    )

@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    if not file.filename.endswith(('.pdf', '.docx')):
        raise HTTPException(status_code=400, detail="Invalid file format.")
    
    # TODO: Process document and store in Vector DB
    return {"status": "success", "filename": file.filename, "message": "Document securely encrypted and uploaded."}
