import "dotenv/config"

export const env = {
  port: Number(process.env.PORT ?? 3002),
  version: process.env.SERVICE_VERSION ?? "1.0.0",
  databaseUrl: process.env.DATABASE_URL ?? "",
  logLevel: process.env.LOG_LEVEL ?? "info",
  internalToken: process.env.INTERNAL_SERVICE_TOKEN ?? "",
}

export function assertEnv() {
  if (!env.databaseUrl) {
    throw new Error("DATABASE_URL is required for menu-service")
  }
}