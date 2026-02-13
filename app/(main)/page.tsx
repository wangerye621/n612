"use client";

import * as React from "react";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";
import { Header } from "@/components/layout/header";
import { useTaskStore } from "@/stores/task-store";
import { Task } from "@/types";
import { Clock, Flag } from "lucide-react";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/checkbox";

export default function TodayPage() {
  const today = new Date();
  const tasks = useTaskStore((state) => state.tasks);
  const toggleTask = useTaskStore((state) => state.toggleTask);
  
  const todayStr = format(today, "yyyy-MM-dd");
  const todayTasks = tasks.filter((t) => t.dueDate === todayStr && !t.completed);

  const completedCount = todayTasks.filter((t) => t.completed).length;
  const totalCount = todayTasks.length;

  return (
    <div className="flex flex-col h-full">
      <Header
        title="今天"
        subtitle={format(today, "M月d日 EEEE", { locale: zhCN })}
      />

      <div className="flex-1 overflow-y-auto p-4">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm text-stone-500 dark:text-stone-400">
            {completedCount}/{totalCount} 任务已完成
          </span>
        </div>

        <div className="space-y-2">
          {todayTasks.map((task) => (
            <TaskItem key={task.id} task={task} onToggle={toggleTask} />
          ))}

          {todayTasks.length === 0 && (
            <div className="text-center py-12 text-stone-500 dark:text-stone-400">
              <p className="text-lg">今天没有待办事项</p>
              <p className="text-sm mt-2">享受你的美好一天！</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function TaskItem({ task, onToggle }: { task: Task; onToggle: (id: string) => void }) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 p-3 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700 transition-colors group",
        task.completed && "opacity-60"
      )}
    >
      <Checkbox
        checked={task.completed}
        onCheckedChange={() => onToggle(task.id)}
        className="mt-0.5 border-stone-300 dark:border-stone-600"
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "text-sm font-medium text-stone-900 dark:text-stone-100",
              task.completed && "line-through text-stone-500"
            )}
          >
            {task.title}
          </span>

          {task.priority > 0 && (
            <Flag
              className={cn(
                "size-3",
                task.priority === 3 && "text-red-500 fill-red-500",
                task.priority === 2 && "text-orange-500 fill-orange-500",
                task.priority === 1 && "text-blue-500 fill-blue-500"
              )}
            />
          )}
        </div>

        {task.content && (
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 line-clamp-2">
            {task.content}
          </p>
        )}

        <div className="flex items-center gap-3 mt-2">
          {task.dueTime && (
            <span className="flex items-center gap-1 text-xs text-stone-500 dark:text-stone-400">
              <Clock className="size-3" />
              {task.dueTime}
            </span>
          )}

          {task.tags.length > 0 && (
            <div className="flex items-center gap-1">
              {task.tags.map((tagId) => {
                const tagColors: Record<string, string> = {
                  "tag-1": "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
                  "tag-2": "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
                  "tag-3": "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300",
                  "tag-4": "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
                };
                return (
                  <span
                    key={tagId}
                    className={cn(
                      "px-1.5 py-0.5 text-[10px] rounded",
                      tagColors[tagId] || "bg-stone-100 text-stone-700"
                    )}
                  >
                    {tagId.replace("tag-", "")}
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
