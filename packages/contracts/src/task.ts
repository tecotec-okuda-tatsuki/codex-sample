import { z } from "zod";

export const TaskStatusSchema = z.enum(["backlog", "in_progress", "review", "completed"]);
export const TaskPrioritySchema = z.enum(["low", "medium", "high"]);

export const TaskSchema = z.object({
  id: z.string().uuid(),
  title: z
    .string()
    .min(1, { message: "タイトルは必須です。" })
    .max(120, { message: "タイトルは120文字以下にしてください。" }),
  description: z
    .string()
    .max(2000, { message: "説明は2000文字以下にしてください。" })
    .optional()
    .nullable(),
  status: TaskStatusSchema,
  priority: TaskPrioritySchema,
  dueDate: z
    .string()
    .datetime({ offset: true })
    .optional()
    .nullable(),
  createdAt: z.string().datetime({ offset: true }),
  updatedAt: z.string().datetime({ offset: true })
});

export const TaskListResponseSchema = z.object({
  data: z.array(TaskSchema)
});

export const TaskResponseSchema = z.object({
  data: TaskSchema
});

export const TaskCreateSchema = z.object({
  title: TaskSchema.shape.title,
  description: TaskSchema.shape.description,
  priority: TaskPrioritySchema.default("medium"),
  dueDate: TaskSchema.shape.dueDate
});

export const TaskUpdateSchema = z.object({
  id: TaskSchema.shape.id,
  title: TaskSchema.shape.title.optional(),
  description: TaskSchema.shape.description,
  status: TaskStatusSchema.optional(),
  priority: TaskPrioritySchema.optional(),
  dueDate: TaskSchema.shape.dueDate
});

export const TaskFilterSchema = z.object({
  status: TaskStatusSchema.optional()
});

export type TaskDTO = z.infer<typeof TaskSchema>;
export type TaskListResponseDTO = z.infer<typeof TaskListResponseSchema>;
export type TaskResponseDTO = z.infer<typeof TaskResponseSchema>;
export type TaskCreateDTO = z.infer<typeof TaskCreateSchema>;
export type TaskUpdateDTO = z.infer<typeof TaskUpdateSchema>;
export type TaskFilterDTO = z.infer<typeof TaskFilterSchema>;
