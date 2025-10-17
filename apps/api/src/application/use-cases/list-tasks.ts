import type { TaskFilterDTO } from "@codex/contracts";
import type { Task, TaskRepository } from "@codex/domain";

/**
 * Retrieve tasks using optional filters.
 */
export class ListTasksUseCase {
  public constructor(private readonly repository: TaskRepository) {}

  /**
   * Retrieve all tasks matching the optional filter.
   */
  public async execute(filter?: TaskFilterDTO): Promise<Task[]> {
    return this.repository.list({
      status: filter?.status
    });
  }
}
