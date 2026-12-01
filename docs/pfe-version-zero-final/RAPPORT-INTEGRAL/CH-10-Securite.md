# Chapitre 10 — Sécurité, protection des données et conformité

Reprise développée de `../corpus-version-zero/07-DEVOPS-SECURITE-DEPLOIEMENT.md` et `31-VALORISATION` (mécanismes invisibles).

## 10.1 Authentification et RBAC

Supabase Auth, rôles dans `user_metadata`, garde `requireAdmin` sur routes sensibles. Tests RBAC `[D]`.

## 10.2 RLS PostgreSQL

Scripts `63-public-rls-hardening.sql`, `64-sensitive-data-lockdown.sql`, fonction `is_staff_or_admin()`. **Validation prod** : action manuelle étudiant (`32`).

## 10.3 Durcissement applicatif

CSP/HSTS (`next.config.mjs`), upload magic bytes, Stripe rate limit, audit SHA-256 caisse.

## 10.4 AgentOps

Anti-injection et masquage sortie — nécessaire dès que des données ERP alimentent un LLM.

## 10.5 Supply chain

SBOM CycloneDX, Dependabot, npm audit — campagne `[D]`.

[FIGURE 10.1 — `../diagrammes/pipeline-devops-devsecops.mmd`]

## 10.6 RGPD

Données client (e-mail, adresses livraison) — registre de traitements **à rédiger** par l'étudiante `[P]`, non présent dans le dépôt.