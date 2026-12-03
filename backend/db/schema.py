from sqlalchemy import Column, Date, DateTime, Integer, String
from sqlalchemy.sql import func

from db.database import base


class Task(base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(String, nullable=False, default="")
    priority = Column(String, nullable=False, default="Medium")
    status = Column(String, nullable=False, default="Not Started")
    dueDate = Column(Date, nullable=False)
    createdAt = Column(DateTime(timezone=True), server_default=func.now())
