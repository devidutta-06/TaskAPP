import datetime

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import select
from sqlalchemy.orm import Session

from db.database import get_db
from db.model import Priority, Status, TaskCreate, TaskRead, TaskUpdate
from db.schema import Task

router = APIRouter(
    prefix="/tasks",
    tags=["tasks"],
)


@router.get("", response_model=list[TaskRead])
def list_tasks(
    status: Status | None = None,
    priority: Priority | None = None,
    overdue: bool | None = None,
    search: str | None = Query(default=None, min_length=1),
    db: Session = Depends(get_db),
):
    query = select(Task)
    today = datetime.date.today()

    if status is not None:
        query = query.where(Task.status == status)

    if priority is not None:
        query = query.where(Task.priority == priority)

    if search:
        query = query.where(Task.title.ilike(f"%{search.strip()}%"))

    if overdue is True:
        query = query.where(Task.dueDate < today, Task.status != "Completed")
    elif overdue is False:
        query = query.where((Task.dueDate >= today) | (Task.status == "Completed"))

    return db.scalars(query.order_by(Task.createdAt.desc(), Task.id.desc())).all()


@router.get("/{task_id}", response_model=TaskRead)
def get_task(task_id: int, db: Session = Depends(get_db)):
    task = db.get(Task, task_id)
    if task is None:
        raise HTTPException(status_code=404, detail="Task not found")
    return task


@router.post("", response_model=TaskRead, status_code=201)
def create_task(task: TaskCreate, db: Session = Depends(get_db)):
    new_task = Task(**task.model_dump())
    db.add(new_task)
    db.commit()
    db.refresh(new_task)
    return new_task


@router.patch("/{task_id}", response_model=TaskRead)
def update_task(task_id: int, updates: TaskUpdate, db: Session = Depends(get_db)):
    task = db.get(Task, task_id)
    if task is None:
        raise HTTPException(status_code=404, detail="Task not found")

    for field, value in updates.model_dump(exclude_unset=True).items():
        setattr(task, field, value)

    db.commit()
    db.refresh(task)
    return task


@router.delete("/{task_id}", status_code=204)
def delete_task(task_id: int, db: Session = Depends(get_db)):
    task = db.get(Task, task_id)
    if task is None:
        raise HTTPException(status_code=404, detail="Task not found")

    db.delete(task)
    db.commit()
