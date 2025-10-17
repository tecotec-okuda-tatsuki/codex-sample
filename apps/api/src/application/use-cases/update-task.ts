import type { TaskUpdateDTO } from "@codex/contracts";
import type { Task, TaskRepository } from "@codex/domain";

import { TaskNotFoundError } from "../errors/task-not-found-error";

/**
 * Use case encapsulating task mutation logic.
 */
export class UpdateTaskUseCase {
  public constructor(private readonly repository: TaskRepository) {}

  /**
   * Apply partial updates to an existing task.
   */
  public async execute(input: TaskUpdateDTO): Promise<Task> {
    const task = await this.repository.findById(input.id);

    if (!task) {
      throw new TaskNotFoundError(input.id);
    }

    if (typeof input.title === "string" || typeof input.description !== "undefined" || typeof input.priority !== "undefined" || typeof input.dueDate !== "undefined") {
      task.updateDetails({
        title: input.title,
        description: input.description ?? undefined,
        priority: input.priority,
        dueDate: input.dueDate ? new Date(input.dueDate) : null
      });
    }

    if (input.status) {
      task.transitionTo(input.status);
    }

    await this.repository.save(task);

    return task;
  }
}
