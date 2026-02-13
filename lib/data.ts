import { Task, Folder, Tag } from "@/types";
import { format } from "date-fns";

const today = format(new Date(), "yyyy-MM-dd");

export const tags: Tag[] = [
  { id: "tag-1", name: "工作", color: "#ef4444" },
  { id: "tag-2", name: "个人", color: "#3b82f6" },
  { id: "tag-3", name: "紧急", color: "#f97316" },
  { id: "tag-4", name: "学习", color: "#22c55e" },
];

export const folders: Folder[] = [
  {
    id: "inbox",
    name: "收件箱",
    icon: "inbox",
    type: "inbox",
    sortOrder: 0,
  },
  {
    id: "project-1",
    name: "工作项目",
    icon: "briefcase",
    type: "project",
    sortOrder: 1,
    expanded: true,
    children: [
      {
        id: "project-1-1",
        name: "产品开发",
        icon: "code",
        type: "project",
        parentId: "project-1",
        sortOrder: 0,
      },
      {
        id: "project-1-2",
        name: "市场营销",
        icon: "megaphone",
        type: "project",
        parentId: "project-1",
        sortOrder: 1,
      },
    ],
  },
  {
    id: "project-2",
    name: "个人生活",
    icon: "home",
    type: "project",
    sortOrder: 2,
    children: [
      {
        id: "project-2-1",
        name: "家庭事务",
        icon: "users",
        type: "project",
        parentId: "project-2",
        sortOrder: 0,
      },
      {
        id: "project-2-2",
        name: "健康运动",
        icon: "heart",
        type: "project",
        parentId: "project-2",
        sortOrder: 1,
      },
    ],
  },
  {
    id: "project-3",
    name: "学习成长",
    icon: "book-open",
    type: "project",
    sortOrder: 3,
  },
];

export const tasks: Task[] = [
  {
    id: "task-1",
    title: "完成项目计划文档",
    content: "撰写详细的项目计划，包括时间线和资源分配",
    completed: false,
    dueDate: today,
    dueTime: "14:00",
    priority: 2,
    projectId: "project-1-1",
    folderId: "project-1",
    tags: ["tag-1", "tag-3"],
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "task-2",
    title: "团队周例会",
    completed: false,
    dueDate: today,
    dueTime: "10:00",
    priority: 1,
    folderId: "project-1",
    tags: ["tag-1"],
    createdAt: "2024-01-14T09:00:00Z",
    updatedAt: "2024-01-14T09:00:00Z",
  },
  {
    id: "task-3",
    title: "回复客户邮件",
    completed: true,
    dueDate: today,
    dueTime: "09:00",
    priority: 1,
    folderId: "project-1",
    tags: ["tag-1"],
    createdAt: "2024-01-14T08:00:00Z",
    updatedAt: "2024-01-14T09:30:00Z",
  },
  {
    id: "task-4",
    title: "健身房锻炼",
    completed: false,
    dueDate: today,
    dueTime: "18:30",
    priority: 0,
    projectId: "project-2-2",
    folderId: "project-2",
    tags: ["tag-2"],
    createdAt: "2024-01-13T20:00:00Z",
    updatedAt: "2024-01-13T20:00:00Z",
  },
  {
    id: "task-5",
    title: "购买日用品",
    content: "牛奶、面包、鸡蛋、水果",
    completed: false,
    dueDate: today,
    priority: 0,
    folderId: "inbox",
    tags: ["tag-2"],
    createdAt: "2024-01-12T16:00:00Z",
    updatedAt: "2024-01-12T16:00:00Z",
  },
  {
    id: "task-6",
    title: "阅读技术书籍",
    content: "《深入理解计算机系统》Chapter 5",
    completed: false,
    dueDate: today,
    dueTime: "21:00",
    priority: 0,
    projectId: "project-3",
    folderId: "project-3",
    tags: ["tag-4"],
    createdAt: "2024-01-11T12:00:00Z",
    updatedAt: "2024-01-11T12:00:00Z",
  },
  {
    id: "task-7",
    title: "整理学习笔记",
    completed: false,
    priority: 0,
    projectId: "project-3",
    folderId: "project-3",
    tags: ["tag-4"],
    createdAt: "2024-01-10T14:00:00Z",
    updatedAt: "2024-01-10T14:00:00Z",
  },
];

export function getTasksByDate(date: string): Task[] {
  return tasks.filter((task) => task.dueDate === date && !task.completed);
}

export function getInboxTasks(): Task[] {
  return tasks.filter((task) => task.folderId === "inbox" && !task.completed);
}

export function getTodayTasks(): Task[] {
  return tasks.filter((task) => task.dueDate === today && !task.completed);
}
