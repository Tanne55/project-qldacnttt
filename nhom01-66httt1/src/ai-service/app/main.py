import os
from datetime import datetime, timezone
from fastapi import FastAPI

app = FastAPI(
    title="QLDATN AI & RAG Service",
    version="0.1.0",
    description="Dịch vụ xử lý tài liệu RAG và mô phỏng bảo vệ ĐATN bằng LLM (nhom01-66httt1)",
)


@app.get("/health")
def health_check():
    return {
        "service": "qldatn-ai-service",
        "status": "ok",
        "llm_provider": os.getenv("LLM_PROVIDER", "openai"),
        "llm_model": os.getenv("LLM_MODEL", "gpt-4o-mini"),
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
