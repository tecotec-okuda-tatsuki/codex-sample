import { Task, type TaskRepository } from "@codex/domain";

/**
 * Simple in-memory repository ideal for demos or tests.
 */
export class InMemoryTaskRepository implements TaskRepository {
  private readonly storage = new Map<string, Task>();

  public constructor(seed: Task[] = []) {
    seed.forEach((task) => {
      this.storage.set(task.id, task);
    });
  }

  public async list(filter?: { status?: Task["status"] }): Promise<Task[]> {
    const tasks = Array.from(this.storage.values());

    if (!filter?.status) {
      return tasks.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
    }

    return tasks
      .filter((task) => task.status === filter.status)
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }

  public async findById(id: Task["id"]): Promise<Task | null> {
    return this.storage.get(id) ?? null;
  }

  public async save(task: Task): Promise<void> {
    this.storage.set(task.id, task);
  }

  public async delete(id: Task["id"]): Promise<void> {
    this.storage.delete(id);
  }
}
