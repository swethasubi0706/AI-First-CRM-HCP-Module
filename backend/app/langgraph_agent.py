from typing import TypedDict
import re

from langgraph.graph import StateGraph, END
from langchain_core.messages import HumanMessage

from app.agent import llm
from app.tools import (
    log_interaction,
    search_interaction,
    edit_interaction,
    delete_interaction,
    suggest_followup,
)


class AgentState(TypedDict):
    user_input: str
    response: str


def ai_extract(state: AgentState):

    user_text = state["user_input"].lower()

    # ---------------- FOLLOW-UP TOOL ----------------
    if (
        user_text.startswith("suggest follow-up")
        or user_text.startswith("suggest follow up")
    ):
        return {
            "response": suggest_followup.invoke(
                {"summary": state["user_input"]}
            )
        }

    # ---------------- EDIT TOOL ----------------
    if user_text.startswith("edit") or user_text.startswith("update"):

        return {
            "response": edit_interaction.invoke(
                {"details": state["user_input"]}
            )
        }

    # ---------------- DELETE TOOL ----------------
    if user_text.startswith("delete"):

        match = re.search(r"\d+", state["user_input"])

        if not match:
            return {
                "response": "Please provide an interaction ID."
            }

        interaction_id = match.group()

        return {
            "response": delete_interaction.invoke(
                {"interaction_id": interaction_id}
            )
        }

    # ---------------- SEARCH TOOL ----------------
    if user_text.startswith("search"):

        hcp_name = re.sub(
            r"(?i)^search\s+",
            "",
            state["user_input"]
        ).strip()

        return {
            "response": search_interaction.invoke(
                {"hcp_name": hcp_name}
            )
        }

    # ---------------- AI EXTRACTION ----------------
    prompt = f"""
You are an AI CRM assistant.

Read the HCP interaction below.

Extract these fields and return ONLY valid JSON.

Fields:
- hcp_name
- interaction_type
- interaction_date
- attendees
- topics_discussed
- materials_shared
- samples_distributed
- sentiment
- outcomes
- followup_actions

Interaction:
{state["user_input"]}
"""

    result = llm.invoke([HumanMessage(content=prompt)])

    return {
        "response": result.content
    }


graph = StateGraph(AgentState)

graph.add_node("extract", ai_extract)

graph.set_entry_point("extract")

graph.add_edge("extract", END)

agent = graph.compile()

tools = [
    log_interaction,
    search_interaction,
    edit_interaction,
    delete_interaction,
    suggest_followup,
]