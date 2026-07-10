import os
from dotenv import load_dotenv
from langchain_groq import ChatGroq

load_dotenv()

llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=os.getenv("GROQ_API_KEY"),
)


def extract_interaction(text: str):

    prompt = f"""
You are an AI CRM assistant for pharmaceutical sales representatives.

Read the HCP interaction below and extract the information.

IMPORTANT RULES:

1. Return ONLY valid JSON.
2. Do NOT add explanations.
3. interaction_type MUST be exactly one of:
   - Meeting
   - Call
   - Email
4. sentiment MUST be exactly one of:
   - Positive
   - Neutral
   - Negative
5. interaction_date MUST be in YYYY-MM-DD format.
6. attendees should be a comma-separated string.
7. topics_discussed should be a comma-separated string.
8. materials_shared should be a comma-separated string.
9. samples_distributed should be a comma-separated string.
10. outcomes should be plain text.
11. followup_actions should be plain text.
12. If a field is missing, return an empty string.

Return this exact JSON format:

{{
    "hcp_name": "",
    "interaction_type": "",
    "interaction_date": "",
    "attendees": "",
    "topics_discussed": "",
    "materials_shared": "",
    "samples_distributed": "",
    "sentiment": "",
    "outcomes": "",
    "followup_actions": ""
}}

Interaction:
{text}
"""

    response = llm.invoke(prompt)

    return response.content