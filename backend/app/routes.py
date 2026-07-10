from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from .database import SessionLocal
from . import crud, schemas

router = APIRouter()


# Database Session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# Create Interaction
@router.post("/interactions", response_model=schemas.InteractionResponse)
def create_interaction(
    interaction: schemas.InteractionCreate,
    db: Session = Depends(get_db),
):
    return crud.create_interaction(db, interaction)


# Get All Interactions
@router.get("/interactions", response_model=list[schemas.InteractionResponse])
def get_interactions(db: Session = Depends(get_db)):
    return crud.get_interactions(db)


# Delete Interaction
@router.delete("/interactions/{interaction_id}")
def delete_interaction(
    interaction_id: int,
    db: Session = Depends(get_db),
):
    crud.delete_interaction(db, interaction_id)
    return {"message": "Interaction deleted successfully"}