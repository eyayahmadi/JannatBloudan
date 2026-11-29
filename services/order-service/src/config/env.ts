export const env = {
  port: Number(process.env.PORT ?? 3003),
  version: process.env.SERVICE_VERSION ?? "1.0.0",
  databaseUrl: process.env.DATABASE_URL ?? "",
  menuServiceUrl: (process.env.MENU_SERVICE_URL ?? "http://127.0.0.1:3002").replace(/\/$/, ""),
  rabbitUrl: process.env.RABBITMQ_URL ?? "",
  logLevel: process.env.LOG_LEVEL ?? "info",
}

export function assertEnv() {
  if (!env.databaseUrl) {
    throw new Error("DATABASE_URL is required")
  }
}