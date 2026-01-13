from pydantic import BaseModel
from typing import Optional, Literal
from datetime import datetime


class TaskCreate(BaseModel):
    title: str
    description: str
    status: Literal["todo", "in-progress", "done"]
    priority: int
    due_date: Optional[str] = None

class TaskInDB(TaskCreate):
    id: str
    created_at: str
