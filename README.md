# AI-First CRM HCP Module

An AI-powered Customer Relationship Management (CRM) application for Healthcare Professionals (HCPs). The system allows medical representatives to log, manage, search, update, and analyze HCP interactions using AI.

## Features

- AI-based interaction auto-fill using Groq LLM
- Log HCP interactions
- Search interactions by HCP name
- Update interaction details
- Delete interactions
- AI-generated follow-up suggestions
- Material selection
- Sample distribution
- Sentiment analysis
- Dashboard for interaction management

## Tech Stack

### Frontend
- React
- Redux Toolkit
- Material UI
- Axios

### Backend
- FastAPI
- Python
- LangGraph
- LangChain
- Groq LLM
- SQLAlchemy
- MySQL

## AI Tools

- Auto Interaction Extraction
- Search Tool
- Edit Tool
- Delete Tool
- Follow-up Suggestion Tool

## Project Structure

```
AI-HCP-CRM
│
├── backend
│   ├── app
│   ├── main.py
│   └── requirements.txt
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
└── README.md
```

## Installation

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## API Documentation

```
http://127.0.0.1:8000/docs
```

## Author

Swetha Subi