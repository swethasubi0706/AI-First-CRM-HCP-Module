from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json

from .database import engine
from .models import Base
from .routes import router
from app.langgraph_agent import agent

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI-First CRM HCP API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)


@app.get("/")
def home():
    return {
        "message": "Welcome to AI-First CRM HCP Backend"
    }


@app.get("/health")
def health():
    return {
        "status": "Backend is running"
    }


class AIRequest(BaseModel):
    message: str


@app.post("/ai/log")
def ai_log(request: AIRequest):

    result = agent.invoke({
        "user_input": request.message
    })

    response = result["response"]

    print("\n========== AI RESPONSE ==========")
    print(response)
    print("=================================\n")

    clean = (
        response.replace("```json", "")
                .replace("```", "")
                .strip()
    )

    try:
        data = json.loads(clean)

        return {
            "message": (
                f"✅ Interaction logged successfully!\n\n"
                f"HCP: {data.get('hcp_name')}\n"
                f"Type: {data.get('interaction_type')}\n"
                f"Sentiment: {data.get('sentiment')}\n\n"
                f"The interaction details have been automatically populated."
            ),
            "data": data
        }

    except json.JSONDecodeError:

        return {
            "message": response,
            "data": None
        }