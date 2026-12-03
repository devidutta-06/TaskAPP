export type Priority = 'Low' | 'Medium' | 'High'
export type Status = 'Not Started' | 'Ongoing' | 'Completed'

export const PRIORITIES: Priority[] = ['Low', 'Medium', 'High']
export const STATUSES: Status[] = ['Not Started', 'Ongoing', 'Completed']

export type Task = {
  id: number
  title: string
  description: string
  priority: Priority
  status: Status
  dueDate: string
  createdAt: string
}

export type NewTask = Omit<Task, 'id' | 'createdAt'>
export type TaskUpdates = Partial<NewTask>

export type TaskModalOutletContext = {
  openEditTask: (task: Task) => void
  openCreateTask: (dueDate?: string) => void
}
