import { randomUUID } from "node:crypto";

import type { TaskRepository } from "../repositories/task-repository";

/**
 * Possible workflow state for a task.
 */
export type TaskStatus = "backlog" | "in_progress" | "review" | "completed";

/**
 * Priority buckets for a task. Influences ordering within the UI.
 */
export type TaskPriority = "low" | "medium" | "high";

export interface TaskProps {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

type TaskCreateParams = Partial<Omit<TaskProps, "id" | "createdAt" | "updatedAt">> &
  Pick<TaskProps, "title"> &
  Partial<Pick<TaskProps, "id" | "createdAt" | "updatedAt">>;

/**
 * Rich domain model encapsulating task lifecycle logic.
 */
export class Task {
  private props: TaskProps;

  private constructor(props: TaskProps) {
    this.props = {
      ...props,
      dueDate: props.dueDate ?? null
    };
  }

  /**
   * Factory method to instantiate a task with defaults.
   */
  public static create(input: TaskCreateParams): Task {
    const now = new Date();
    return new Task({
      id: input.id ?? randomUUID(),
      title: input.title.trim(),
      description: input.description?.trim(),
      status: input.status ?? "backlog",
      priority: input.priority ?? "medium",
      dueDate: input.dueDate ?? null,
      createdAt: input.createdAt ?? now,
      updatedAt: input.updatedAt ?? now
    });
  }

  public get id(): string {
    return this.props.id;
  }

  public get title(): string {
    return this.props.title;
  }

  public get description(): string | undefined {
    return this.props.description;
  }

  public get status(): TaskStatus {
    return this.props.status;
  }

  public get priority(): TaskPriority {
    return this.props.priority;
  }

  public get dueDate(): Date | null | undefined {
    return this.props.dueDate;
  }

  public get createdAt(): Date {
    return this.props.createdAt;
  }

  public get updatedAt(): Date {
    return this.props.updatedAt;
  }

  /**
   * Mutate the task details while keeping timestamps in sync.
   */
  public updateDetails(details: Partial<Pick<TaskProps, "title" | "description" | "priority" | "dueDate">>): void {
    if (details.title) {
      this.props.title = details.title.trim();
    }

    if (typeof details.description !== "undefined") {
      this.props.description = details.description.trim();
    }

    if (details.priority) {
      this.props.priority = details.priority;
    }

    if (typeof details.dueDate !== "undefined") {
      this.props.dueDate = details.dueDate;
    }

    this.touch();
  }

  /**
   * Transition the task to a new workflow status.
   */
  public transitionTo(status: TaskStatus): void {
    this.props.status = status;
    this.touch();
  }

  /**
   * Persist task changes with the provided repository.
   */
  public async persist(repository: TaskRepository): Promise<void> {
    await repository.save(this);
  }

  private touch(): void {
    this.props.updatedAt = new Date();
  }

  /**
   * Convert to a serialisable payload.
   */
  public toJSON(): TaskProps {
    return { ...this.props };
  }
}
