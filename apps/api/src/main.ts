import { createContainer } from "./infrastructure/container";
import { resolveEnvironment } from "./infrastructure/config/environment";
import { createServer } from "./interfaces/http/server";

async function bootstrap(): Promise<void> {
  const env = resolveEnvironment();
  const container = createContainer();

  const server = await createServer({
    container,
    corsOrigin: env.corsOrigin
  });

  try {
    await server.listen({ port: env.port, host: env.host });
    server.log.info(`🚀 API server ready at http://${env.host}:${env.port}`);
  } catch (error) {
    server.log.error(error, "Failed to start server");
    process.exit(1);
  }
}

void bootstrap();
