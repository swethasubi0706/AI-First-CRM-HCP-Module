from sqlalchemy.orm import Session
from . import models, schemas


def create_interaction(db: Session, interaction: schemas.InteractionCreate):
    db_interaction = models.Interaction(
        hcp_name=interaction.hcp_name,
        interaction_type=interaction.interaction_type,
        interaction_date=interaction.interaction_date,
        interaction_time=interaction.interaction_time,
        attendees=interaction.attendees,
        topics_discussed=interaction.topics_discussed,
        materials_shared=interaction.materials_shared,
        samples_distributed=interaction.samples_distributed,
        sentiment=interaction.sentiment,
        outcomes=interaction.outcomes,
        followup_actions=interaction.followup_actions,
    )

    db.add(db_interaction)
    db.commit()
    db.refresh(db_interaction)

    return db_interaction


def get_interactions(db: Session):
    return db.query(models.Interaction).all()


def get_interaction(db: Session, interaction_id: int):
    return (
        db.query(models.Interaction)
        .filter(models.Interaction.id == interaction_id)
        .first()
    )


def delete_interaction(db: Session, interaction_id: int):
    interaction = (
        db.query(models.Interaction)
        .filter(models.Interaction.id == interaction_id)
        .first()
    )

    if not interaction:
        return False

    db.delete(interaction)
    db.commit()

    return True


def search_interactions(db: Session, hcp_name: str):
    return (
        db.query(models.Interaction)
        .filter(models.Interaction.hcp_name.ilike(f"%{hcp_name}%"))
        .all()
    )
def update_sentiment(db: Session, interaction_id: int, sentiment: str):

    interaction = (
        db.query(models.Interaction)
        .filter(models.Interaction.id == interaction_id)
        .first()
    )

    if not interaction:
        return None

    interaction.sentiment = sentiment

    db.commit()
    db.refresh(interaction)

    return interaction