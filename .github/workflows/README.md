# Workflows GitHub Actions

| Fichier | Usage |
|---------|--------|
| **`ci-cd.yml`** | **Pipeline principal** — typecheck, `test:all`, build Next, microservices, fault test |
| `ci.yml` | Pipeline léger historique (redondant ; peut être désactivé) |
| `docker-microservices.yml` | Build images Docker (manuel / push services) |
| `dataops.yml` | Validation catalogue DataOps (manuel) |

Après **push manuel** vers GitHub, vérifier l'onglet Actions → workflow **Jannat Bloudan — DevOps CI/CD & Quality Gates**.