import { z } from "zod";

const EnvironmentSchema = z.object({
  API_PORT: z.coerce.number().int().min(0).max(65535).default(3333),
  API_HOST: z.string().default("0.0.0.0"),
  CORS_ORIGIN: z.string().default("http://localhost:3000")
});

export type Environment = {
  readonly port: number;
  readonly host: string;
  readonly corsOrigin: string;
};

/**
 * Parse environment variables with validation.
 */
export function resolveEnvironment(
  env: NodeJS.ProcessEnv = process.env
): Environment {
  const parsed = EnvironmentSchema.parse(env);

  return {
    port: parsed.API_PORT,
    host: parsed.API_HOST,
    corsOrigin: parsed.CORS_ORIGIN
  };
}
