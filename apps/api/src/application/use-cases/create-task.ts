import type { TaskCreateDTO } from "@codex/contracts";
import { Task, type TaskRepository } from "@codex/domain";

/**
 * Use case responsible for creating tasks.
 */
export class CreateTaskUseCase {
  public constructor(private readonly repository: TaskRepository) {}

  /**
   * Create and persist a task from the provided payload.
   */
  public async execute(input: TaskCreateDTO): Promise<Task> {
    const task = Task.create({
      title: input.title,
      description: input.description ?? undefined,
      priority: input.priority,
      dueDate: input.dueDate ? new Date(input.dueDate) : null
    });

    await this.repository.save(task);

    return task;
  }
}
