
export type TaskStatus =
  | "PENDING"
  | "IN_PROGRESS"
  | "COMPLETED";

export type TaskPriority =
  | "LOW"
  | "MEDIUM"
  | "HIGH";

export type SortBy = "createdAt" | "dueDate";

export type SortOrder = "asc" | "desc";

// Represents a task received from the backend
export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}

// Data sent when creating a task
export interface CreateTaskPayload {
  title: string;
  description?: string;
  priority?: TaskPriority;
  dueDate?: string;
}

// Data sent when updating a task
export interface UpdateTaskPayload {
  title?: string;
  description?: string | null;
  priority?: TaskPriority;
  status?: TaskStatus;
  dueDate?: string | null;
}

// Query parameters for fetching tasks
export interface GetTasksParams {
  page?: number;
  limit?: number;
  status?: TaskStatus;
  priority?: TaskPriority;
  search?: string;
  sortBy?: SortBy;
  order?: SortOrder;
}

// Pagination information returned by the backend
export interface TaskPagination {
  totalTasks: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

// Data returned by the GET tasks endpoint
export interface GetTasksData {
  tasks: Task[];
  pagination: TaskPagination;
}
