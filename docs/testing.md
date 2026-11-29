# Tests

## Automatisés

- `npm run microservices:smoke` — santé gateway + endpoints (nécessite stack démarrée)
- `npm run microservices:test:integration` — tests Node (`services/tests/integration.mjs`)

## Manuels (checklist)

- [ ] Chaque service `/health` et `/ready` (DB)
- [ ] Swagger exécutable sur chaque service
- [ ] Commande via gateway avec validation Menu
- [ ] Événement RabbitMQ après création commande
- [ ] Réservations via frontend avec `USE_API_GATEWAY=1`
- [ ] Rejet JWT sur routes protégées (à compléter sur gateway)
- [ ] Isolation panne Reservation Service

## Résultats

## Résultats session finale (automatisés)

| Test | Résultat |
|------|----------|
| `npm run typecheck` | Pass |
| `npm run build` | Pass |
| `npm run test:tax` | 3/3 pass |
| `npm run test:invoice-remaining` | 5/5 pass |
| i18n keys (fr/en/de/ar) | 0 missing |
| Docker smoke | Manuel avec `.env.microservices` |

À documenter après exécution sur votre machine avec `.env.microservices` réel (ne pas utiliser la prod pour tests destructifs).