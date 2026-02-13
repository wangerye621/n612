"use client"

import { format } from "date-fns"
import { CalendarIcon, TagIcon } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

export type Priority = "low" | "medium" | "high"

export interface Task {
  id: string
  title: string
  completed: boolean
  priority: Priority
  tags: string[]
  dueDate: Date | null
  description?: string
}

interface TaskItemProps {
  task: Task
  onToggle: (id: string) => void
  onClick: (task: Task) => void
}

const priorityConfig: Record<Priority, { label: string; className: string }> = {
  low: { label: "Low", className: "bg-stone-100 text-stone-600 dark:bg-stone-800 dark:text-stone-400" },
  medium: { label: "Medium", className: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" },
  high: { label: "High", className: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" },
}

export function TaskItem({ task, onToggle, onClick }: TaskItemProps) {
  const priority = priorityConfig[task.priority]
  const isOverdue = task.dueDate && task.dueDate < new Date() && !task.completed

  return (
    <div
      className={cn(
        "group flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-stone-50 dark:hover:bg-stone-800/50 cursor-pointer",
        task.completed && "opacity-60"
      )}
      onClick={() => onClick(task)}
    >
      <Checkbox
        checked={task.completed}
        onCheckedChange={() => onToggle(task.id)}
        onClick={(e) => e.stopPropagation()}
        className="mt-0.5 border-stone-300 dark:border-stone-600 data-[state=checked]:bg-stone-600 data-[state=checked]:border-stone-600 dark:data-[state=checked]:bg-stone-400 dark:data-[state=checked]:border-stone-400"
      />
      
      <div className="flex-1 min-w-0">
        <p className={cn(
          "text-sm font-medium text-stone-900 dark:text-stone-100",
          task.completed && "line-through text-stone-500 dark:text-stone-500"
        )}>
          {task.title}
        </p>
        
        <div className="flex flex-wrap items-center gap-2 mt-2">
          <span className={cn(
            "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium",
            priority.className
          )}>
            {priority.label}
          </span>
          
          {task.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs bg-stone-100 text-stone-600 dark:bg-stone-800 dark:text-stone-400"
            >
              <TagIcon className="size-3" />
              {tag}
            </span>
          ))}
          
          {task.dueDate && (
            <span className={cn(
              "inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs",
              isOverdue 
                ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" 
                : "bg-stone-100 text-stone-600 dark:bg-stone-800 dark:text-stone-400"
            )}>
              <CalendarIcon className="size-3" />
              {format(task.dueDate, "MMM d")}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
