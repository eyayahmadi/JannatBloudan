# Vérification technique — Chapitre 5 (hors rapport)

Références utilisées pour les affirmations principales (dépôt `pfe-main/`).

## Socle et sécurité

| Affirmation | Référence |
|-------------|-----------|
| 8 rôles + alias | `lib/auth/roles.ts`, `lib/auth/admin-api.ts` |
| RLS | Migrations Supabase / `docs/pfe-technical-knowledge-final/01-INVENTAIRE-FONCTIONNEL-COMPLET.md` |
| Routes caisse protégées | `app/api/caisse/**/route.ts` (`requireRoles`) |
| En-têtes HTTP | `next.config.mjs` |

## Portail et menu (5.2)

| Affirmation | Référence |
|-------------|-----------|
| Catalogue no-store | `next.config.mjs`, `GET /api/menu` |
| i18n + RTL | `lib/menu/menu-i18n.ts`, `lib/menu/menu-catalog-service.ts` |
| Traduction | `POST /api/translate` |

## Commande QR (5.3)

| Affirmation | Référence |
|-------------|-----------|
| Validation serveur | `app/api/orders/qr/route.ts`, `lib/orders/validate-order-items.ts` |
| RPC atomique | `insert_table_order_with_items` (SQL migrations / `scripts/`) |
| Résolution table | `GET /api/public/table-resolve` |

## Salle (5.4)

| Affirmation | Référence |
|-------------|-----------|
| Cycle de vie table | `lib/table-lifecycle.ts` |
| Fusion / transfert | `app/api/caisse/merge-tables`, `transfer-table` |

## KDS (5.5)

| Affirmation | Référence |
|-------------|-----------|
| Files stations | Vues `v_station_queue`, `v_station_stats` |
| Ticket bilingue | `lib/print/kitchen-ticket.ts` |
| API stations | `app/api/stations/**` |

## Caisse (5.6)

| Affirmation | Référence |
|-------------|-----------|
| TVA centimes 19/7 % | `lib/tax/calculate-tax.ts` |
| Paiement idempotent | `lib/caisse/process-payment.ts` |
| Audit SHA-256 | `lib/caisse/audit.ts` |
| TSE absente | `lib/compliance/de-fiscal-readiness.ts` (`tseSignature: null`) |

## Livraison (5.8)

| Affirmation | Référence |
|-------------|-----------|
| Stripe durci | `app/api/payments/stripe/route.ts`, `lib/security/hardening.ts` |
| GPS | `app/delivery/**`, `lib/delivery/types.ts` |

## Réservations / événements (5.9)

| Affirmation | Référence |
|-------------|-----------|
| Capacité / waitlist | `lib/events/event-availability.ts`, `waitlist-service.ts` |
| Scan billet | `app/admin/events/[id]/scan` |

## Stocks & OCR (5.11–5.12)

| Affirmation | Référence |
|-------------|-----------|
| OCR factures | `lib/supplier-invoices/extract.ts`, `match.ts` |
| Validation humaine | Statuts `pending_review` |
| Agent stock | `app/api/ai/stock/route.ts` |

## BI (5.13)

| Affirmation | Référence |
|-------------|-----------|
| 5 KPI / 8 dimensions / 10 charts | `lib/bi/bi-engine.ts` (`BI_METRICS`, `BI_DIMENSIONS`, `BiChartType`) |
| Menu Engineering | `classifyMenuEngineering()` même fichier |
| API | `app/api/admin/bi/route.ts` |

## DataOps (5.14)

| Affirmation | Référence |
|-------------|-----------|
| 14 nœuds / 13 flux | `lib/dataops/lineage.ts` |
| Score 4D pondérations | `lib/dataops/` + `lib/ops/devops-dataops-mlops.ts` |
| Feature Store mémoire | `buildAiFeatureStore()` |

## ML / MLOps (5.15–5.16)

| Affirmation | Référence |
|-------------|-----------|
| Ridge saisonnier + Naive J-7 | `lib/ml/sales-forecast-model.ts` |
| Export format MLflow | `lib/mlops/mlflow-compatible.ts` |
| Artefact | `data/ml-artifacts/sales-forecast-latest.json` |

## Agents / AgentOps (5.17–5.19)

| Affirmation | Référence |
|-------------|-----------|
| 14 agents live/poc | `app/api/ai/coordinator/route.ts` (`buildCoordinatorPayload`) |
| Garde-fous | `lib/ai/agentops.ts` |
| Chatbot | `app/api/chatbot/route.ts` |

## Microservices (5.20)

| Affirmation | Référence |
|-------------|-----------|
| Ports / DLQ | `docker-compose.yml`, `services/*` |
| Test fault | `npm run test:microservices:fault` (résultats ch.6) |

## DevOps / déploiement (5.22–5.23)

| Affirmation | Référence |
|-------------|-----------|
| GitHub Actions | `.github/workflows/ci-cd.yml` |
| Jenkins | `Jenkinsfile` |
| SBOM | `scripts/generate-sbom.mjs`, `docs/final-validation/sbom-cyclonedx.json` |
| Vercel prod | README dépôt / config projet |

## Maturité / non implémenté

| Élément | Statut |
|---------|--------|
| TSE BSI certifié | Hors périmètre |
| MLflow serveur déployé | Non — export JSON seulement |
| Cluster Docker production | Configuré, non substitué à Vercel |
| Couplage forecast → achats automatique | Non fermé — alertes seuil + agent stock |

## Points à confirmer manuellement

- Région exacte Supabase (tableau de bord cloud).
- Consommation SQL automatique ingrédients sur chaque commande (triggers vs partiel).