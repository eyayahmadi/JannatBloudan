# Plan de Sauvegarde et Reprise après Incident (Backup & Disaster Recovery) — Jannat Bloudan

> [!IMPORTANT]
> **Distinction honnête** : Ce document formalise la **stratégie de sauvegarde et reprise (DRP)** adaptée au restaurant Jannat Bloudan ainsi que les mécanismes de rollback applicatif/ML vérifiés localement. Un **test de restauration PostgreSQL complet sur base isolée** reste à exécuter une fois la référence projet Supabase active reconnectée (aucune restauration n'a été tentée sur une base de production).

---

## 1. Objectifs cibles RPO / RTO (contexte PME restauration)

| Composant critique | RPO cible *(perte max tolérée)* | RTO cible *(durée max d'interruption)* | Mécanisme recommandé |
|---|---:|---:|---|
| **Base PostgreSQL / Supabase** (`orders`, `invoices`, `payments`, `audit_logs`) | **≤ 24 h** (plan Standard) / **≤ 5 min** (PITR Pro recommandé en prod) | **≤ 30 min** | Backups quotidiens chiffrés Supabase + PITR (*Point-in-Time Recovery*) + export chiffré hebdomadaire `pg_dump` hors site UE |
| **Application Next.js (Vercel / Docker)** | **0** *(code versionné Git)* | **≤ 5 min** | Instant Rollback Vercel ou redéploiement image Docker taguée précédente |
| **5 Microservices Fastify + RabbitMQ** | **0** *(stateless, état dans PostgreSQL)* | **≤ 5 min** | Redémarrage orchestré (`docker-compose.prod.yml` / Render blueprint `render.yaml`) |
| **Modèle ML Prévision des ventes** | **0** *(artefacts JSON versionnés)* | **Instantané (< 1 s)** | Rollback automatique intégré vers `seasonal-naive-j7-v1.0` si la validation se dégrade |
| **Médias produits (Supabase Storage)** | **≤ 24 h** | **≤ 30 min** | Synchronisation périodique du bucket public `menu-product-images` |

---

## 2. Procédures de reprise et rollback vérifiées vs à tester

| Procédure | Statut réel | Détail |
|---|---|---|
| **Rollback automatique MLOps** (`OLS v2.1 → Naive J-7 v1.0`) | **Vérifié par code et tests** | Automatisé sur critère MAE Validation dans `lib/ml/sales-forecast-model.ts` |
| **Isolation de panne microservice** (`503 UPSTREAM_UNAVAILABLE`) | **Exécuté et validé en live** | `npm run test:microservices:fault` prouve le maintien en service de `auth-service` lors de l'arrêt brutal de `reservation-service` |
| **Repli IA déterministe** (panne OpenAI / absence clé) | **Exécuté et validé en live** | `/api/chatbot` bascule proprement en `source: "rules"` sans erreur 500 |
| **Restauration `pg_dump` / PITR sur instance de staging isolée** | **Documenté — À exécuter hors prod** | À valider après reconnexion du projet Supabase actif : restaurer un dump récent sur un projet Supabase de staging séparé, puis vérifier les comptages `orders`/`invoices`/`payments` via `npm run dataops:audit` |

---

## 3. Protection des sauvegardes et configurations
- Aucun secret ni mot de passe de base de données n'est stocké dans Git (`.gitignore` vérifié par `test:devsecops`).
- Les sauvegardes de variables d'environnement (`.env.local`, secrets Vercel/Render/Jenkins) doivent être conservées dans un coffre-fort chiffré (*password manager* ou Vault), jamais en clair par email ou dans le dépôt.
- Les backups comptables/fiscaux doivent respecter la durée légale de conservation allemande (10 ans pour pièces comptables GoBD) dans une région UE (conformité DSGVO).
