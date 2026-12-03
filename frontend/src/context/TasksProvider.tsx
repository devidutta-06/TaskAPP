import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import * as api from '../lib/api'
import type { NewTask, Status, Task, TaskUpdates } from '../types'
import { TasksContext } from './TasksContext'

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong'
}

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refreshTasks = useCallback(async () => {
    setLoading(true)
    try {
      const data = await api.fetchTasks()
      setTasks(data)
      setError(null)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refreshTasks()
  }, [refreshTasks])

  const addTask = useCallback(async (task: NewTask) => {
    const created = await api.createTask(task)
    setTasks((prev) => [created, ...prev])
    setError(null)
  }, [])

  const updateTask = useCallback(async (id: number, updates: TaskUpdates) => {
    const updated = await api.updateTask(id, updates)
    setTasks((prev) => prev.map((task) => (task.id === id ? updated : task)))
    setError(null)
  }, [])

  const updateTaskStatus = useCallback(
    async (id: number, status: Status) => {
      await updateTask(id, { status })
    },
    [updateTask],
  )

  const updateTaskDueDate = useCallback(
    async (id: number, dueDate: string) => {
      await updateTask(id, { dueDate })
    },
    [updateTask],
  )

  const deleteTask = useCallback(async (id: number) => {
    await api.deleteTask(id)
    setTasks((prev) => prev.filter((task) => task.id !== id))
    setError(null)
  }, [])

  const value = useMemo(
    () => ({
      tasks,
      loading,
      error,
      refreshTasks,
      addTask,
      updateTask,
      updateTaskStatus,
      updateTaskDueDate,
      deleteTask,
    }),
    [tasks, loading, error, refreshTasks, addTask, updateTask, updateTaskStatus, updateTaskDueDate, deleteTask],
  )

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
}
