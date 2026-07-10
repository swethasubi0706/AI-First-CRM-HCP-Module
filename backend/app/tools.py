from langchain.tools import tool
from app.database import SessionLocal
from app import crud


@tool
def log_interaction(interaction: str) -> str:
    """Log a new HCP interaction."""
    return f"Interaction logged successfully:\n{interaction}"


@tool
def search_interaction(hcp_name: str) -> str:
    """
    Search interaction history by HCP name.
    """

    db = SessionLocal()

    try:
        interactions = crud.search_interactions(db, hcp_name)

        if not interactions:
            return f"No interactions found for '{hcp_name}'."

        result = ""

        for interaction in interactions:
            result += (
                f"ID: {interaction.id}\n"
                f"HCP: {interaction.hcp_name}\n"
                f"Type: {interaction.interaction_type}\n"
                f"Date: {interaction.interaction_date}\n"
                f"Sentiment: {interaction.sentiment}\n"
                f"Topics: {interaction.topics_discussed}\n"
                "------------------------\n"
            )

        return result

    finally:
        db.close()

import re
from app.database import SessionLocal
from app import crud


@tool
def edit_interaction(details: str) -> str:
    """
    Update interaction sentiment.
    Example:
    Edit interaction 12 sentiment Neutral
    """

    match = re.search(
        r"(\d+).*sentiment\s+(\w+)",
        details,
        re.IGNORECASE
    )

    if not match:
        return (
            "Usage:\n"
            "Edit interaction 12 sentiment Neutral"
        )

    interaction_id = int(match.group(1))
    sentiment = match.group(2)

    db = SessionLocal()

    try:

        interaction = crud.update_sentiment(
            db,
            interaction_id,
            sentiment
        )

        if interaction is None:
            return "Interaction not found."

        return (
            f"✅ Interaction {interaction_id} "
            f"updated successfully.\n"
            f"New sentiment: {sentiment}"
        )

    finally:
        db.close()

from app.database import SessionLocal
from app import crud

@tool
def delete_interaction(interaction_id: str) -> str:
    """
    Delete an interaction from the database.
    """

    db = SessionLocal()

    try:
        success = crud.delete_interaction(
            db,
            int(interaction_id)
        )

        if success:
            return f"✅ Interaction {interaction_id} deleted successfully."

        return f"❌ Interaction {interaction_id} not found."

    finally:
        db.close()


@tool
def suggest_followup(summary: str) -> str:
    """
    Suggest follow-up actions based on an HCP interaction.
    """

    return (
        "📋 Suggested Follow-up Actions\n\n"
        "1. Schedule a follow-up meeting within 2 weeks.\n"
        "2. Share additional clinical evidence.\n"
        "3. Collect doctor's feedback on the product.\n"
        "4. Record any objections or adverse events.\n"
        "5. Update the CRM after the next visit."
    )