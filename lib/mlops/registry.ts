import "server-only"

/** Registre des modèles IA utilisés — source de vérité documentation/code. */
export const ML_MODEL_REGISTRY = {
  embedding: {
    id: "text-embedding-3-small",
    provider: "openai",
    dimensions: 1536,
    envKeys: ["OPENAI_API_KEY", "AI_API_KEY"],
    table: "client_memory_embeddings",
  },
  chatbot: {
    id: "gpt-4o-mini",
    provider: "openai",
    envKeys: ["OPENAI_API_KEY"],
    observability: "agent_executions",
  },
  ocr: {
    id: "openai-vision",
    provider: "openai",
    envKeys: ["OCR_API_KEY", "OPENAI_API_KEY"],
    config: "OCR_PROVIDER",
  },
} as const

export type MlModelId = keyof typeof ML_MODEL_REGISTRY