import { createContext, useContext } from 'react'
import type { NewTask, Status, Task, TaskUpdates } from '../types'

export type TasksContextValue = {
  tasks: Task[]
  loading: boolean
  error: string | null
  refreshTasks: () => Promise<void>
  addTask: (task: NewTask) => Promise<void>
  updateTask: (id: number, updates: TaskUpdates) => Promise<void>
  updateTaskStatus: (id: number, status: Status) => Promise<void>
  updateTaskDueDate: (id: number, dueDate: string) => Promise<void>
  deleteTask: (id: number) => Promise<void>
}

export const TasksContext = createContext<TasksContextValue | undefined>(undefined)

export function useTasks() {
  const context = useContext(TasksContext)
  if (!context) {
    throw new Error('useTasks must be used within a TasksProvider')
  }
  return context
}
