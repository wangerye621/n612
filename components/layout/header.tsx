"use client";

import * as React from "react";
import { Search, Plus, Bell, Settings, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/stores/auth-store";

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    document.cookie = "auth-authenticated=; path=/; max-age=0";
    router.push("/login");
  };

  return (
    <header className="h-14 border-b border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-950 flex items-center justify-between px-4 shrink-0">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
          {title}
        </h1>
        {subtitle && (
          <span className="text-sm text-stone-500 dark:text-stone-400">
            {subtitle}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-stone-400" />
          <Input
            placeholder="搜索任务..."
            className="w-64 pl-9 h-8 bg-stone-100 dark:bg-stone-900 border-0 text-sm"
          />
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="text-stone-600 dark:text-stone-400"
        >
          <Bell className="size-4" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="text-stone-600 dark:text-stone-400"
        >
          <Settings className="size-4" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          className="text-stone-600 dark:text-stone-400"
          onClick={handleLogout}
        >
          <LogOut className="size-4" />
        </Button>

        <Button size="sm" className="gap-1">
          <Plus className="size-4" />
          <span>添加任务</span>
        </Button>
      </div>
    </header>
  );
}
