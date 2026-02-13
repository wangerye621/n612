"use client"

import { useState } from "react"
import { FilterIcon, PlusIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { TaskItem, type Task } from "./task-item"
import { cn } from "@/lib/utils"

interface TaskListProps {
  tasks: Task[]
  onToggle: (id: string) => void
  onTaskClick: (task: Task) => void
  onAddClick: () => void
}

type FilterOption = "all" | "today" | "upcoming" | "completed"

export function TaskList({ tasks, onToggle, onTaskClick, onAddClick }: TaskListProps) {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<FilterOption>("all")

  const filteredTasks = tasks.filter((task) => {
    if (search && !task.title.toLowerCase().includes(search.toLowerCase())) {
      return false
    }

    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000)
    const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)

    switch (filter) {
      case "today":
        if (!task.dueDate) return false
        return task.dueDate >= today && task.dueDate < tomorrow
      case "upcoming":
        if (!task.dueDate) return false
        return task.dueDate >= tomorrow && task.dueDate < nextWeek
      case "completed":
        return task.completed
      default:
        return true
    }
  })

  const filters: { value: FilterOption; label: string }[] = [
    { value: "all", label: "All" },
    { value: "today", label: "Today" },
    { value: "upcoming", label: "Upcoming" },
    { value: "completed", label: "Completed" },
  ]

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 p-4 border-b border-stone-200 dark:border-stone-700">
        <Input
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-stone-50 dark:bg-stone-800 border-stone-200 dark:border-stone-700"
        />
        <Button
          size="icon"
          variant="outline"
          className="border-stone-200 dark:border-stone-700"
        >
          <FilterIcon className="size-4" />
        </Button>
        <Button
          size="icon"
          className="bg-stone-700 hover:bg-stone-800 dark:bg-stone-600 dark:hover:bg-stone-500"
          onClick={onAddClick}
        >
          <PlusIcon className="size-4" />
        </Button>
      </div>

      <div className="flex gap-1 p-2 border-b border-stone-200 dark:border-stone-700 overflow-x-auto">
        {filters.map((f) => (
          <Button
            key={f.value}
            variant={filter === f.value ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setFilter(f.value)}
            className={cn(
              "text-stone-600 dark:text-stone-400",
              filter === f.value && "bg-stone-100 dark:bg-stone-800"
            )}
          >
            {f.label}
          </Button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {filteredTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-stone-500 dark:text-stone-400">
            <p className="text-sm">No tasks found</p>
          </div>
        ) : (
          <div className="space-y-1">
            {filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggle}
                onClick={onTaskClick}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
