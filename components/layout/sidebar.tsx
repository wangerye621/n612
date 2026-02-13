"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { folders, tags } from "@/lib/data";
import {
  Home,
  Calendar,
  Inbox,
  Trash2,
  Tag,
  ChevronRight,
  ChevronDown,
  Plus,
  Briefcase,
  Code,
  Megaphone,
  Users,
  Heart,
  BookOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  home: Home,
  calendar: Calendar,
  inbox: Inbox,
  briefcase: Briefcase,
  code: Code,
  megaphone: Megaphone,
  users: Users,
  heart: Heart,
  "book-open": BookOpen,
};

interface NavItem {
  id: string;
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

const mainNavItems: NavItem[] = [
  { id: "today", name: "今天", href: "/", icon: Home },
  { id: "calendar", name: "日历", href: "/calendar", icon: Calendar },
  { id: "inbox", name: "收件箱", href: "/inbox", icon: Inbox, badge: 5 },
];

export function Sidebar() {
  const pathname = usePathname();
  const [expandedFolders, setExpandedFolders] = React.useState<Set<string>>(
    new Set(["project-1", "project-2"])
  );

  const toggleFolder = (folderId: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(folderId)) {
        next.delete(folderId);
      } else {
        next.add(folderId);
      }
      return next;
    });
  };

  const renderFolderIcon = (iconName?: string) => {
    const Icon = iconName ? iconMap[iconName] : Folder;
    return Icon ? <Icon className="size-4" /> : <Folder className="size-4" />;
  };

  return (
    <aside className="w-60 h-screen border-r border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950 flex flex-col">
      <div className="flex-1 overflow-y-auto py-2">
        <nav className="space-y-0.5 px-2">
          {mainNavItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Tooltip key={item.id} delayDuration={0}>
                <TooltipTrigger asChild>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                      isActive
                        ? "bg-stone-200 dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                        : "text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 hover:text-stone-900 dark:hover:text-stone-100"
                    )}
                  >
                    <Icon className="size-4 shrink-0" />
                    <span className="flex-1 text-left">{item.name}</span>
                    {item.badge && (
                      <span className="text-xs text-stone-500 dark:text-stone-400">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right">{item.name}</TooltipContent>
              </Tooltip>
            );
          })}
        </nav>

        <div className="my-3 mx-2 h-px bg-stone-200 dark:bg-stone-800" />

        <div className="px-2">
          <div className="flex items-center justify-between px-3 py-1.5">
            <span className="text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider">
              项目
            </span>
            <Button
              variant="ghost"
              size="icon-xs"
              className="size-5 text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200"
            >
              <Plus className="size-3" />
            </Button>
          </div>

          <div className="space-y-0.5">
            {folders
              .filter((f) => f.type === "project")
              .map((folder) => (
                <div key={folder.id}>
                  <Tooltip delayDuration={0}>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => toggleFolder(folder.id)}
                        className={cn(
                          "w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                          "text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 hover:text-stone-900 dark:hover:text-stone-100"
                        )}
                      >
                        {folder.children?.length ? (
                          expandedFolders.has(folder.id) ? (
                            <ChevronDown className="size-3 shrink-0" />
                          ) : (
                            <ChevronRight className="size-3 shrink-0" />
                          )
                        ) : (
                          <span className="size-3 shrink-0" />
                        )}
                        <span className="text-stone-600 dark:text-stone-400">
                          {renderFolderIcon(folder.icon)}
                        </span>
                        <span className="flex-1 text-left">{folder.name}</span>
                      </button>
                    </TooltipTrigger>
                    <TooltipContent side="right">{folder.name}</TooltipContent>
                  </Tooltip>

                  {folder.children &&
                    expandedFolders.has(folder.id) &&
                    folder.children.map((child) => (
                      <Tooltip key={child.id} delayDuration={0}>
                        <TooltipTrigger asChild>
                          <Link
                            href={`/projects/${child.id}`}
                            className={cn(
                              "w-full flex items-center gap-2 px-3 py-2 pl-9 rounded-md text-sm font-medium transition-colors",
                              pathname === `/projects/${child.id}`
                                ? "bg-stone-200 dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                                : "text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 hover:text-stone-900 dark:hover:text-stone-100"
                            )}
                          >
                            <span className="text-stone-500 dark:text-stone-400">
                              {renderFolderIcon(child.icon)}
                            </span>
                            <span className="flex-1 text-left">{child.name}</span>
                          </Link>
                        </TooltipTrigger>
                        <TooltipContent side="right">{child.name}</TooltipContent>
                      </Tooltip>
                    ))}
                </div>
              ))}
          </div>
        </div>

        <div className="my-3 mx-2 h-px bg-stone-200 dark:bg-stone-800" />

        <div className="px-2">
          <div className="flex items-center justify-between px-3 py-1.5">
            <span className="text-xs font-medium text-stone-500 dark:text-stone-400 uppercase tracking-wider">
              标签
            </span>
            <Button
              variant="ghost"
              size="icon-xs"
              className="size-5 text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200"
            >
              <Plus className="size-3" />
            </Button>
          </div>

          <div className="space-y-0.5">
            {tags.map((tag) => (
              <Tooltip key={tag.id} delayDuration={0}>
                <TooltipTrigger asChild>
                  <Link
                    href={`/tags/${tag.id}`}
                    className={cn(
                      "w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                      pathname === `/tags/${tag.id}`
                        ? "bg-stone-200 dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                        : "text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 hover:text-stone-900 dark:hover:text-stone-100"
                    )}
                  >
                    <Tag
                      className="size-4"
                      style={{ color: tag.color }}
                    />
                    <span className="flex-1 text-left">{tag.name}</span>
                  </Link>
                </TooltipTrigger>
                <TooltipContent side="right">{tag.name}</TooltipContent>
              </Tooltip>
            ))}
          </div>
        </div>

        <div className="my-3 mx-2 h-px bg-stone-200 dark:bg-stone-800" />

        <nav className="space-y-0.5 px-2">
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Link
                href="/trash"
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  pathname === "/trash"
                    ? "bg-stone-200 dark:bg-stone-800 text-stone-900 dark:text-stone-100"
                    : "text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-900 hover:text-stone-900 dark:hover:text-stone-100"
                )}
              >
                <Trash2 className="size-4" />
                <span className="flex-1 text-left">回收站</span>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right">回收站</TooltipContent>
          </Tooltip>
        </nav>
      </div>
    </aside>
  );
}

function Folder({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  );
}
