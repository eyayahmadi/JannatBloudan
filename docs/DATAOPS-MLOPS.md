# DataOps & MLOps — Jannat Bloudan

## Positionnement académique

| Couche | Rôle dans le projet |
|--------|---------------------|
| **DataOps** | Qualité des données, pipelines RAG, catalogue sources, jobs idempotents |
| **MLOps** | Traçage agents IA, registre modèles, feedback, rapports d’exécution |
| **BI** | `lib/bi/bi-engine.ts`, rapports admin (données Supabase) |

```mermaid
flowchart LR
  subgraph sources [Sources métier]
    O[Commandes]
    R[Avis]
    M[Mémoire client]
  end
  subgraph dataops [DataOps]
    ING[ingest-embeddings.mjs]
    VAL[validate-rag-env.mjs]
  end
  subgraph store [Stockage]
    PG[(pgvector Supabase)]
  end
  subgraph mlops [MLOps]
    CHAT[Chatbot / Agents admin]
    OBS[agent_executions]
    RPT[agent-ops-report.mjs]
  end
  sources --> ING --> PG
  VAL --> PG
  CHAT --> OBS --> RPT
  PG --> CHAT
```

## Catalogue pipeline

Fichier : `infrastructure/dataops/pipeline.config.json`

- Sources RAG : commandes, avis, mémoire client, demandes événements  
- Cible : `client_memory_embeddings` (1536 dims, OpenAI `text-embedding-3-small`)  
- Fallback lexical si pas de pgvector / pas de clé OpenAI (`lib/agent-memory/store.ts`)

## Commandes

```powershell
# Validation environnement + RPC (sans coût OpenAI)
npm run dataops:validate

# Ingestion RAG (prod data — utiliser --limit et --dry-run d'abord)
npm run dataops:ingest:dry
npm run dataops:ingest -- --limit 20

# Rapport agents 30j (lecture seule)
npm run dataops:agents:report
```

## Garde-fous DataOps

- **`--dry-run`** sur l’ingestion avant écriture  
- Upsert par `source_type` + `source_id` (idempotent)  
- **Ne pas** lancer d’ingestion massive sur prod sans limite  
- Pas de seeds historiques menu  
- OCR factures : `lib/server/env-providers.ts` (désactivable)

## MLOps observabilité

- Table **`agent_executions`** : latence, tokens, coût, statut, `trace_id`  
- Table **`agent_feedback`** : signaux UX / RL  
- Code : `lib/ai/observability.ts`, `lib/mlops/trace.ts`  
- Registre modèles : `lib/mlops/registry.ts`

## Vector backends

| Mode | Condition |
|------|-----------|
| **pgvector** | Migration 08 + `ingest-embeddings` |
| **Lexical** | défaut sans Pinecone |
| **Pinecone / Weaviate** | variables `PINECONE_*` / `WEAVIATE_*` (optionnel) |

## CI

Workflow **`.github/workflows/dataops.yml`** : validation catalogue + dry-run ingest (si secrets GitHub configurés).

## Captures mémoire

1. Sortie JSON `dataops:validate`  
2. `client_memory_embeddings` count dans Supabase Table Editor  
3. Admin → AI → une page avec métriques  
4. `docs/reports/agent-ops-summary.json`  
5. Schéma Mermaid ci-dessus (export PNG)

## Limites honnêtes

- Pas de Kubeflow / MLflow déployé (hors scope PFE)  
- Pas de re-entraînement automatique de modèles custom  
- Charge LLM gérée manuellement (clés API, budgets OpenAI)