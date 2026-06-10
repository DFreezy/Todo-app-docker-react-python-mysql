from datetime import datetime
from pydantic import BaseModel, Field


class MessageCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    message: str = Field(min_length=1, max_length=1000)


class MessageResponse(MessageCreate):
    id: int
    created_at: datetime

    model_config = {"from_attributes": True}
