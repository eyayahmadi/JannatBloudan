# Implémentation DevOps & CI/CD — Jannat Bloudan

## 1. Objectif d'ingénierie

Garantir une chaîne d'intégration et de validation continue reproductible localement et en CI, couvrant à la fois le monolithe modulaire Next.js 16, les 5 microservices Fastify, les contrôles DataOps/MLOps/AgentOps/DevSecOps et la validation des manifestes Docker Compose.

---

## 2. Composants DevOps en place et améliorés

| Artefact | Rôle | Statut vérifié |
|---|---|---|
| [`Jenkinsfile`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/Jenkinsfile) | Pipeline déclaratif Jenkins en 8 étapes aligné sur GitHub Actions (compatible Linux `sh` et Windows `bat`) | Créé et aligné sur les scripts `package.json` |
| [`.github/workflows/ci-cd.yml`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/.github/workflows/ci-cd.yml) | Workflow CI principal en 3 jobs (`frontend-quality-and-build`, `microservices-build-and-resilience`, `docker-compose-validation`) | Enrichi avec `test:devsecops`, `test:dataops`, `test:mlops`, `test:agentops` et `npm audit` |
| [`.github/workflows/dataops.yml`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/.github/workflows/dataops.yml) | Validation manuelle du catalogue DataOps JSON et de l'environnement RAG `pgvector` | Préservé et compatible avec `pipeline.config.json` v2.0.0 |
| [`Dockerfile`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/Dockerfile) & 5 `services/*/Dockerfile` | Conteneurisation multi-étapes Next.js standalone (`DOCKER_BUILD=1`) et microservices Node 22 | Préservés et cohérents |
| [`docker-compose.yml`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docker-compose.yml) & [`docker-compose.prod.yml`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docker-compose.prod.yml) | Orchestration locale et production (API Gateway, 4 microservices, RabbitMQ, healthchecks) | Vérifiés |
| [`render.yaml`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/render.yaml) | Blueprint Infrastructure-as-Code pour déploiement des microservices | Préservé |
| [`infrastructure/scripts/healthcheck-all.ps1`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/infrastructure/scripts/healthcheck-all.ps1) | Sonde de disponibilité multi-services sous Windows | Préservé |
| [`app/admin/ops-hub/page.tsx`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/app/admin/ops-hub/page.tsx) | Tableau de bord unifié DevOps · DataOps · MLOps côté administration | Opérationnel et protégé RBAC |

---

## 3. Étapes du pipeline unifié (`Jenkinsfile` & `ci-cd.yml`)

1. **Checkout & Vérification environnement** : contrôle des versions Node.js (`>= 20.9.0`, cible CI Node 22) et npm.
2. **Installation reproductible** : `npm ci --prefer-offline --no-audit` garantissant le respect strict de `package-lock.json`.
3. **Analyse statique TypeScript** : `npm run typecheck` (`tsc --noEmit`, tolérance zéro erreur).
4. **Porte DevSecOps & RBAC** : `npm run test:devsecops` (5 contrôles statiques/config) + `npm run test:security` (15 tests RBAC/isolation).
5. **Suite complète de tests automatisés** :
   - Métier fiscalité, facturation & tickets cuisine (`test:tax`, `test:invoice-remaining`, `test:prep-ticket`).
   - Cohérence menu temps réel & i18n 4 langues (`test:menu-i18n`).
   - Moteur BI & Ops Hub (`test:bi`, `test:ops`).
   - DataOps, MLOps & AgentOps (`test:dataops`, `test:mlops`, `test:agentops`).
6. **Build production Next.js** : `npm run build` compilant l'ensemble des **202 routes** (statiques et dynamiques) via Turbopack.
7. **Microservices & Résilience** : compilation TypeScript des 5 microservices (`api-gateway`, `auth-service`, `menu-service`, `order-service`, `reservation-service`) suivie du test d'isolation de panne en conditions réelles (`npm run test:microservices:fault`).
8. **Validation Infrastructure** : vérification syntaxique de `docker-compose.yml` et `docker-compose.prod.yml` (`docker compose config`) + archivage des rapports dans Jenkins.

---

## 4. Reproductibilité locale des commandes clés

```powershell
# Vérification complète sans déployer
npm.cmd run typecheck
npm.cmd run test:all
npm.cmd run build
```

> [!NOTE]
> Conformément aux règles de sécurité du projet, aucun secret de production n'est codé dans `Jenkinsfile` ni dans `.github/workflows/*.yml`. Les variables sensibles passent par les *Credentials Jenkins* ou *GitHub Actions Secrets*.
