/**
 * Shared environment variables for the web client.
 */
export const env = Object.freeze({
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:3333"
});
