import {
  TaskCreateSchema,
  TaskFilterSchema,
  TaskListResponseSchema,
  TaskResponseSchema,
  TaskUpdateSchema,
  type TaskCreateDTO,
  type TaskFilterDTO,
  type TaskListResponseDTO,
  type TaskResponseDTO,
  type TaskUpdateDTO
} from "@codex/contracts";

import { env } from "./env";

export class ApiError extends Error {
  public constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Compose absolute API URL with optional query params.
 */
function createUrl(path: string, searchParams?: URLSearchParams | Record<string, string | undefined>): string {
  const url = new URL(path, env.apiBaseUrl);

  if (searchParams instanceof URLSearchParams) {
    searchParams.forEach((value, key) => {
      if (value) {
        url.searchParams.set(key, value);
      }
    });
  } else if (searchParams) {
    Object.entries(searchParams).forEach(([key, value]) => {
      if (value) {
        url.searchParams.set(key, value);
      }
    });
  }

  return url.toString();
}

async function request<T>(
  input: RequestInfo | URL,
  init?: RequestInit & { readonly schema?: { parse(data: unknown): T } }
): Promise<T> {
  const response = await fetch(input, {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...init?.headers
    },
    ...init
  });

  if (response.status === 204 || response.status === 205) {
    return undefined as T;
  }

  const contentType = response.headers.get("content-type");
  const payload: unknown = contentType?.includes("application/json") ? await response.json() : await response.text();

  if (!response.ok) {
    const message =
      typeof payload === "object" && payload !== null && "message" in payload
        ? String((payload as { message: unknown }).message)
        : response.statusText;
    throw new ApiError(message, response.status);
  }

  if (init?.schema) {
    return init.schema.parse(payload);
  }

  return payload as T;
}

export async function listTasks(filter?: TaskFilterDTO): Promise<TaskListResponseDTO> {
  const parsedFilter = filter ? TaskFilterSchema.parse(filter) : undefined;

  return request(createUrl("/tasks", { status: parsedFilter?.status }), {
    cache: "no-store",
    schema: TaskListResponseSchema
  });
}

export async function createTask(payload: TaskCreateDTO): Promise<TaskResponseDTO> {
  const body = TaskCreateSchema.parse(payload);

  return request(createUrl("/tasks"), {
    method: "POST",
    body: JSON.stringify(body),
    schema: TaskResponseSchema
  });
}

export async function updateTask(payload: TaskUpdateDTO): Promise<TaskResponseDTO> {
  const body = TaskUpdateSchema.parse(payload);

  return request(createUrl(`/tasks/${body.id}`), {
    method: "PATCH",
    body: JSON.stringify({
      title: body.title,
      description: body.description,
      status: body.status,
      priority: body.priority,
      dueDate: body.dueDate
    }),
    schema: TaskResponseSchema
  });
}

export async function deleteTask(id: string): Promise<void> {
  await request(createUrl(`/tasks/${id}`), {
    method: "DELETE"
  });
}
