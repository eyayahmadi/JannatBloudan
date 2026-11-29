import "server-only"

import { logAgentExecution, type AgentExecutionLog } from "@/lib/ai/observability"

/** Trace MLOps standard : correlation ID + log agent_executions. */
export async function traceMlOperation(
  agentName: string,
  startedAt: number,
  payload: Omit<AgentExecutionLog, "agentName" | "latencyMs">,
): Promise<string | null> {
  const traceId = payload.traceId ?? crypto.randomUUID()
  return logAgentExecution({
    agentName,
    ...payload,
    traceId,
    latencyMs: Date.now() - startedAt,
  })
}