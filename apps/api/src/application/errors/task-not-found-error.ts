/**
 * Raised when attempting to interact with a missing task.
 */
export class TaskNotFoundError extends Error {
  public constructor(id: string) {
    super(`Task ${id} was not found.`);
    this.name = "TaskNotFoundError";
  }
}
