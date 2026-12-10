import { z } from "zod";

enum TaskPriority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH"
}

enum TaskStatus {
  PENDING = "PENDING",
  COMPLETED = "COMPLETED",
  IN_PROGRESS = "IN_PROGRESS",

}

enum SortOptions {
  CREATED_AT = "createdAt",
  DUE_DATE = "dueDate",
}

export const createTaskSchema = z.object({
  title: z.string().trim().min(3).max(255),

  description: z.string().trim().max(500).optional(),

  priority: z.enum(TaskPriority).default(TaskPriority.MEDIUM),

  dueDate: z.iso.datetime().optional()
});

export type CreateTaskType = z.infer<typeof createTaskSchema>;

export const getTasksSchema = z.object({
  page: z.coerce.number().int().positive().default(1),

  limit: z.coerce.number().int().min(1).max(100).default(10),

  status: z.enum(TaskStatus).optional(),

  priority: z.enum(TaskPriority).optional(),

  search: z.string().trim().optional(),

  sortBy: z.enum(SortOptions).default(SortOptions.CREATED_AT),

  order: z.enum(["asc", "desc"]).default("desc"),
});

export type GetTasksType = z.infer<typeof getTasksSchema>;

export const taskIdSchema = z.object({
  id: z.coerce.number().int().positive()
})

export type TaskIdType = z.infer<typeof taskIdSchema>["id"];

export const updateTaskSchema = z.object({
  title: z.string().trim().min(3).max(255).optional(),

  description: z.string().trim().max(500).nullable().optional(),

  priority: z.enum(TaskPriority).optional(),

  status: z.enum(TaskStatus).optional(),

  dueDate: z.iso.datetime().nullable().optional()
}).refine((data) => Object.keys(data).length > 0, {
  message: "At least one field must be provided for update",
});

export type UpdateTaskType = z.infer<typeof updateTaskSchema>;
