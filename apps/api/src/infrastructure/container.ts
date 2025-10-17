import { Task } from "@codex/domain";

import { CreateTaskUseCase } from "../application/use-cases/create-task";
import { DeleteTaskUseCase } from "../application/use-cases/delete-task";
import { ListTasksUseCase } from "../application/use-cases/list-tasks";
import { UpdateTaskUseCase } from "../application/use-cases/update-task";
import { InMemoryTaskRepository } from "./repositories/in-memory-task-repository";

export interface Container {
  readonly taskRepository: InMemoryTaskRepository;
  readonly createTask: CreateTaskUseCase;
  readonly listTasks: ListTasksUseCase;
  readonly updateTask: UpdateTaskUseCase;
  readonly deleteTask: DeleteTaskUseCase;
}

/**
 * Compose dependencies for the API layer.
 */
export function createContainer(): Container {
  const repository = new InMemoryTaskRepository([
    Task.create({
      title: "プロジェクトのキックオフ資料を準備",
      description: "ステークホルダーに共有する初期資料とタイムライン案をまとめる。",
      priority: "high",
      status: "in_progress",
      dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3)
    }),
    Task.create({
      title: "UI デザインのトークン整理",
      description: "色・タイポグラフィ・スペーシングなどの基礎設計を最新仕様に更新。",
      priority: "medium",
      status: "review"
    }),
    Task.create({
      title: "アクセシビリティ監査レポート",
      priority: "low",
      status: "backlog"
    })
  ]);

  return {
    taskRepository: repository,
    createTask: new CreateTaskUseCase(repository),
    listTasks: new ListTasksUseCase(repository),
    updateTask: new UpdateTaskUseCase(repository),
    deleteTask: new DeleteTaskUseCase(repository)
  };
}
