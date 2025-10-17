import type { Task } from "../entities/task";

/**
 * Abstraction for task persistence.
 */
export interface TaskRepository {
  /**
   * Retrieve all tasks, optionally filtered by status.
   */
  list(filter?: { status?: Task["status"] }): Promise<Task[]>;

  /**
   * Find a single task by identifier.
   */
  findById(id: Task["id"]): Promise<Task | null>;

  /**
   * Persist a task (create or update).
   */
  save(task: Task): Promise<void>;

  /**
   * Remove a task from storage.
   */
  delete(id: Task["id"]): Promise<void>;
}
