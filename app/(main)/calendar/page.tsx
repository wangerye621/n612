"use client";

import * as React from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
} from "date-fns";
import { zhCN } from "date-fns/locale";
import { Header } from "@/components/layout/header";
import { useTaskStore } from "@/stores/task-store";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = React.useState(new Date());
  const [selectedDate, setSelectedDate] = React.useState<Date | null>(null);
  const tasks = useTaskStore((state) => state.tasks);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });

  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const weekDays = ["日", "一", "二", "三", "四", "五", "六"];

  const getTasksForDate = (date: Date) => {
    const dateStr = format(date, "yyyy-MM-dd");
    return tasks.filter((task) => task.dueDate === dateStr);
  };

  const today = new Date();

  return (
    <div className="flex flex-col h-full">
      <Header title="日历" />

      <div className="flex-1 overflow-hidden flex">
        <div className="flex-1 overflow-y-auto p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-stone-900 dark:text-stone-100">
              {format(currentDate, "yyyy年M月", { locale: zhCN })}
            </h2>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() => setCurrentDate(subMonths(currentDate, 1))}
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentDate(new Date())}
              >
                今天
              </Button>
              <Button
                variant="outline"
                size="icon-sm"
                onClick={() => setCurrentDate(addMonths(currentDate, 1))}
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-px bg-stone-200 dark:bg-stone-800 border border-stone-200 dark:border-stone-800 rounded-lg overflow-hidden">
            {weekDays.map((day) => (
              <div
                key={day}
                className="bg-stone-100 dark:bg-stone-900 p-2 text-center text-sm font-medium text-stone-600 dark:text-stone-400"
              >
                {day}
              </div>
            ))}

            {days.map((day) => {
              const dayTasks = getTasksForDate(day);
              const isCurrentMonth = isSameMonth(day, currentDate);
              const isToday = isSameDay(day, today);
              const isSelected = selectedDate && isSameDay(day, selectedDate);

              return (
                <button
                  key={day.toISOString()}
                  onClick={() => setSelectedDate(day)}
                  className={cn(
                    "min-h-24 p-2 bg-white dark:bg-stone-950 hover:bg-stone-50 dark:hover:bg-stone-900 transition-colors text-left",
                    !isCurrentMonth && "opacity-40",
                    isSelected && "bg-stone-100 dark:bg-stone-900"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex items-center justify-center w-7 h-7 text-sm rounded-full",
                      isToday &&
                        "bg-stone-900 text-white dark:bg-white dark:text-stone-900 font-medium"
                    )}
                  >
                    {format(day, "d")}
                  </span>

                  <div className="mt-1 space-y-1">
                    {dayTasks.slice(0, 3).map((task) => (
                      <div
                        key={task.id}
                        className={cn(
                          "text-xs px-1.5 py-0.5 rounded truncate",
                          task.completed
                            ? "bg-stone-100 dark:bg-stone-800 text-stone-500 line-through"
                            : "bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300"
                        )}
                      >
                        {task.title}
                      </div>
                    ))}
                    {dayTasks.length > 3 && (
                      <div className="text-xs text-stone-500 dark:text-stone-400 px-1.5">
                        +{dayTasks.length - 3} 更多
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {selectedDate && (
          <div className="w-72 border-l border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 p-4 overflow-y-auto">
            <h3 className="font-medium text-stone-900 dark:text-stone-100 mb-3">
              {format(selectedDate, "M月d日 EEEE", { locale: zhCN })}
            </h3>

            <div className="space-y-2">
              {getTasksForDate(selectedDate).map((task) => (
                <div
                  key={task.id}
                  className={cn(
                    "p-2 rounded bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800",
                    task.completed && "opacity-60"
                  )}
                >
                  <span
                    className={cn(
                      "text-sm font-medium text-stone-900 dark:text-stone-100",
                      task.completed && "line-through text-stone-500"
                    )}
                  >
                    {task.title}
                  </span>
                  {task.dueTime && (
                    <p className="text-xs text-stone-500 mt-1">
                      {task.dueTime}
                    </p>
                  )}
                </div>
              ))}

              {getTasksForDate(selectedDate).length === 0 && (
                <p className="text-sm text-stone-500 dark:text-stone-400">
                  这一天没有任务
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
