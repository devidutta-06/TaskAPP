import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict

Priority = Literal["Low", "Medium", "High"]
Status = Literal["Not Started", "Ongoing", "Completed"]


class TaskCreate(BaseModel):
    title: str
    description: str = ""
    priority: Priority = "Medium"
    status: Status = "Not Started"
    dueDate: datetime.date


class TaskUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    priority: Priority | None = None
    status: Status | None = None
    dueDate: datetime.date | None = None


class TaskRead(BaseModel):
    id: int
    title: str
    description: str
    priority: Priority
    status: Status
    dueDate: datetime.date
    createdAt: datetime.datetime

    model_config = ConfigDict(from_attributes=True)
