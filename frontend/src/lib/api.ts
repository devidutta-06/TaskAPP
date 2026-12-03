import type { Task, TaskUpdates } from '../types'

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api'

type NewTaskPayload = Omit<Task, 'id' | 'createdAt'>

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers ?? {}),
    },
    ...options,
  })

  if (!response.ok) {
    let detail = 'Request failed'
    try {
      const data = (await response.json()) as { detail?: string }
      if (data.detail) detail = data.detail
    } catch {
      // ignore JSON parse errors for non-JSON responses
    }
    throw new Error(detail)
  }

  if (response.status === 204) return undefined as T
  return (await response.json()) as T
}

export function fetchTasks() {
  return request<Task[]>('/tasks')
}

export function createTask(task: NewTaskPayload) {
  return request<Task>('/tasks', {
    method: 'POST',
    body: JSON.stringify(task),
  })
}

export function updateTask(id: number, updates: TaskUpdates) {
  return request<Task>(`/tasks/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(updates),
  })
}

export function deleteTask(id: number) {
  return request<void>(`/tasks/${id}`, { method: 'DELETE' })
}