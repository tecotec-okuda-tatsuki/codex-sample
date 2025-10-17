import cors from "@fastify/cors";
import Fastify, { type FastifyInstance } from "fastify";
import { ZodError } from "zod";

import type { Container } from "../../infrastructure/container";
import { TaskNotFoundError } from "../../application/errors/task-not-found-error";
import { registerTaskRoutes } from "./routes/task.routes";

export interface CreateServerOptions {
  readonly container: Container;
  readonly corsOrigin: string;
}

/**
 * Build and configure a Fastify server instance.
 */
export async function createServer({ container, corsOrigin }: CreateServerOptions): Promise<FastifyInstance> {
  const server = Fastify({
    logger: {
      transport: {
        target: "pino-pretty",
        options: {
          colorize: true,
          translateTime: "SYS:standard"
        }
      }
    }
  });

  await server.register(cors, {
    origin: corsOrigin,
    credentials: true
  });

  await registerTaskRoutes(server, container);

  server.setErrorHandler((error, request, reply) => {
    if (error instanceof ZodError) {
      return reply.status(400).send({
        message: "Invalid request payload.",
        issues: error.flatten()
      });
    }

    if (error instanceof TaskNotFoundError) {
      return reply.status(404).send({
        message: error.message
      });
    }

    request.log.error(error, "Unhandled error");
    return reply.status(500).send({
      message: "Unexpected server error."
    });
  });

  return server;
}
