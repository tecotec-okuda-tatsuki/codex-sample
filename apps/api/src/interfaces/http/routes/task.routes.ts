import type { FastifyInstance } from "fastify";

import { TaskCreateSchema, TaskFilterSchema, TaskUpdateSchema } from "@codex/contracts";

import type { Container } from "../../../infrastructure/container";
import { toTaskDTO } from "../mappers/task-mapper";

/**
 * Register REST endpoints for task resource management.
 */
export async function registerTaskRoutes(server: FastifyInstance, container: Container): Promise<void> {
  server.get("/tasks", async (request, reply) => {
    const filter = TaskFilterSchema.partial().parse(request.query ?? {});
    const tasks = await container.listTasks.execute(filter);

    return reply.status(200).send({ data: tasks.map(toTaskDTO) });
  });

  server.post("/tasks", async (request, reply) => {
    const payload = TaskCreateSchema.parse(request.body ?? {});
    const task = await container.createTask.execute(payload);

    return reply.status(201).send({ data: toTaskDTO(task) });
  });

  server.patch<{
    Params: { id: string };
  }>("/tasks/:id", async (request, reply) => {
    const payload = TaskUpdateSchema.parse({
      id: request.params.id,
      ...(request.body ?? {})
    });

    const task = await container.updateTask.execute(payload);

    return reply.status(200).send({ data: toTaskDTO(task) });
  });

  server.delete<{
    Params: { id: string };
  }>("/tasks/:id", async (request, reply) => {
    await container.deleteTask.execute(request.params.id);

    return reply.status(204).send();
  });
}
