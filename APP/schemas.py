from pydantic import BaseModel, ConfigDict
from typing import Optional

class PlayerCreate(BaseModel):
    name: str
    chesscom_username: str
    lichess_username: str

class Player(PlayerCreate):
    id: int
    chesscom_rating: Optional[int] = None
    lichess_rating: Optional[int] = None
    model_config = ConfigDict(from_attributes=True)