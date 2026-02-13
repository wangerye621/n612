export interface Task {
  id: string;
  title: string;
  content?: string;
  completed: boolean;
  dueDate?: string;
  dueTime?: string;
  reminder?: string;
  repeat?: string;
  priority: 0 | 1 | 2 | 3;
  projectId?: string;
  folderId?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  folderId?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Folder {
  id: string;
  name: string;
  icon?: string;
  color?: string;
  type: "inbox" | "project" | "note";
  parentId?: string;
  sortOrder: number;
  expanded?: boolean;
  children?: Folder[];
}

export interface Tag {
  id: string;
  name: string;
  color: string;
}
