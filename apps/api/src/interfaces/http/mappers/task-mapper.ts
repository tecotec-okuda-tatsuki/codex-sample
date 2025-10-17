import type { TaskDTO } from "@codex/contracts";
import type { Task } from "@codex/domain";

/**
 * Map domain entity to JSON serialisable transport object.
 */
export function toTaskDTO(task: Task): TaskDTO {
  return {
    id: task.id,
    title: task.title,
    description: task.description ?? null,
    status: task.status,
    priority: task.priority,
    dueDate: task.dueDate ? task.dueDate.toISOString() : null,
    createdAt: task.createdAt.toISOString(),
    updatedAt: task.updatedAt.toISOString()
  };
}
