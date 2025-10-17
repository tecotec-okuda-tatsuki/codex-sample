import type { TaskFilterDTO } from "@codex/contracts";

/**
 * Stable React Query keys for task resources.
 */
const taskRootKey = ["tasks"] as const;

type TaskListKey =
  | readonly ["tasks", "list"]
  | readonly ["tasks", "list", TaskFilterDTO["status"]];

type TaskDetailKey = readonly ["tasks", "detail", string];

const list = (filter?: TaskFilterDTO): TaskListKey =>
  filter?.status
    ? [...taskRootKey, "list", filter.status] as const
    : [...taskRootKey, "list"] as const;

const detail = (id: string): TaskDetailKey => [...taskRootKey, "detail", id] as const;

export const taskKeys = {
  root: taskRootKey,
  list,
  detail
} as const;
