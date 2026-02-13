import { create } from "zustand"
import { persist } from "zustand/middleware"
import { Task } from "@/types"
import { tasks as initialTasks } from "@/lib/data"

interface TaskState {
  tasks: Task[]
  initialized: boolean
  initialize: () => void
  addTask: (task: Omit<Task, "id" | "createdAt" | "updatedAt">) => void
  updateTask: (id: string, updates: Partial<Task>) => void
  deleteTask: (id: string) => void
  toggleTask: (id: string) => void
  getTask: (id: string) => Task | undefined
}

const generateId = () => `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

export const useTaskStore = create<TaskState>()(
  persist(
    (set, get) => ({
      tasks: [],
      initialized: false,

      initialize: () => {
        set({ tasks: initialTasks, initialized: true })
      },

      addTask: (task) => {
        const now = new Date().toISOString()
        const newTask: Task = {
          ...task,
          id: generateId(),
          createdAt: now,
          updatedAt: now,
        }
        set((state) => ({ tasks: [...state.tasks, newTask] }))
      },

      updateTask: (id, updates) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, ...updates, updatedAt: new Date().toISOString() }
              : task
          ),
        }))
      },

      deleteTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        }))
      },

      toggleTask: (id) => {
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id
              ? { ...task, completed: !task.completed, updatedAt: new Date().toISOString() }
              : task
          ),
        }))
      },

      getTask: (id) => {
        return get().tasks.find((task) => task.id === id)
      },
    }),
    {
      name: "task-storage",
    }
  )
)
