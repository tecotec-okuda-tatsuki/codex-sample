import type { TaskRepository } from "@codex/domain";

import { TaskNotFoundError } from "../errors/task-not-found-error";

/**
 * Remove a task permanently.
 */
export class DeleteTaskUseCase {
  public constructor(private readonly repository: TaskRepository) {}

  /**
   * Delete and return whether removal was successful.
   */
  public async execute(id: string): Promise<void> {
    const task = await this.repository.findById(id);

    if (!task) {
      throw new TaskNotFoundError(id);
    }

    await this.repository.delete(id);
  }
}
