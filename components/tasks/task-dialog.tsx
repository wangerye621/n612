"use client"

import { useState, useMemo } from "react"
import { CalendarIcon, TagIcon, XIcon } from "lucide-react"
import { format } from "date-fns"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Task, type Priority } from "./task-item"

interface TaskDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  task: Task | null
  onSave: (task: Task) => void
}

const priorities: { value: Priority; label: string; color: string }[] = [
  { value: "low", label: "Low", color: "bg-stone-400" },
  { value: "medium", label: "Medium", color: "bg-amber-500" },
  { value: "high", label: "High", color: "bg-red-500" },
]

function getInitialFormState(task: Task | null) {
  if (task) {
    return {
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      tags: task.tags,
      dueDate: task.dueDate || undefined,
    }
  }
  return {
    title: "",
    description: "",
    priority: "medium" as Priority,
    tags: [] as string[],
    dueDate: undefined as Date | undefined,
  }
}

export function TaskDialog({ open, onOpenChange, task, onSave }: TaskDialogProps) {
  const [newTag, setNewTag] = useState("")
  
  const formState = useMemo(() => getInitialFormState(task), [task])
  const [title, setTitle] = useState(formState.title)
  const [description, setDescription] = useState(formState.description)
  const [priority, setPriority] = useState<Priority>(formState.priority)
  const [tags, setTags] = useState<string[]>(formState.tags)
  const [dueDate, setDueDate] = useState<Date | undefined>(formState.dueDate)

  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()])
      setNewTag("")
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter((t) => t !== tagToRemove))
  }

  const handleSave = () => {
    if (!title.trim()) return

    const newTask: Task = {
      id: task?.id || crypto.randomUUID(),
      title: title.trim(),
      description: description.trim() || undefined,
      completed: task?.completed || false,
      priority,
      tags,
      dueDate: dueDate || null,
    }

    onSave(newTask)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-white dark:bg-stone-900">
        <DialogHeader>
          <DialogTitle className="text-stone-900 dark:text-stone-100">
            {task ? "Edit Task" : "New Task"}
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <Input
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="bg-stone-50 dark:bg-stone-800 border-stone-200 dark:border-stone-700"
          />

          <Textarea
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="bg-stone-50 dark:bg-stone-800 border-stone-200 dark:border-stone-700 resize-none"
          />

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-stone-700 dark:text-stone-300">
              Priority
            </label>
            <div className="flex gap-2">
              {priorities.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setPriority(p.value)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors ${
                    priority === p.value
                      ? "bg-stone-100 dark:bg-stone-800 ring-1 ring-stone-300 dark:ring-stone-600"
                      : "bg-stone-50 dark:bg-stone-800/50 hover:bg-stone-100 dark:hover:bg-stone-800"
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${p.color}`} />
                  <span className="text-stone-700 dark:text-stone-300">{p.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-stone-700 dark:text-stone-300">
              Due Date
            </label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={`justify-start text-left font-normal bg-stone-50 dark:bg-stone-800 border-stone-200 dark:border-stone-700 ${
                    !dueDate && "text-stone-400"
                  }`}
                >
                  <CalendarIcon className="mr-2 size-4" />
                  {dueDate ? format(dueDate, "PPP") : "Select date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={dueDate}
                  onSelect={setDueDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-stone-700 dark:text-stone-300">
              Tags
            </label>
            <div className="flex gap-2">
              <Input
                placeholder="Add a tag"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddTag()}
                className="bg-stone-50 dark:bg-stone-800 border-stone-200 dark:border-stone-700"
              />
              <Button
                type="button"
                variant="outline"
                onClick={handleAddTag}
                className="border-stone-200 dark:border-stone-700"
              >
                Add
              </Button>
            </div>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-sm bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300"
                  >
                    <TagIcon className="size-3" />
                    {tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="ml-1 hover:text-stone-900 dark:hover:text-stone-100"
                    >
                      <XIcon className="size-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="border-stone-200 dark:border-stone-700"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            disabled={!title.trim()}
            className="bg-stone-700 hover:bg-stone-800 dark:bg-stone-600 dark:hover:bg-stone-500"
          >
            {task ? "Save Changes" : "Create Task"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
