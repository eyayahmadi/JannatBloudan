# Inventaire fonctionnel exhaustif — partie 5/6

Entrées : 40 · Total catalogue : 234

## API-161 — Endpoint /api/stock/alerts

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/stock/alerts` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/stock/alerts |
| **API** | GET `/api/stock/alerts` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-162 — Endpoint /api/admin/finance-tax-settings

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/finance-tax-settings` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/finance-tax-settings |
| **API** | GET `/api/admin/finance-tax-settings` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-163 — Endpoint /api/settings

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/settings` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/settings |
| **API** | GET `/api/settings` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-164 — Endpoint /api/admin/modifiers

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/modifiers` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/modifiers |
| **API** | GET `/api/admin/modifiers` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-165 — Endpoint /api/admin/ops-hub

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/ops-hub` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/ops-hub |
| **API** | GET `/api/admin/ops-hub` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Module décisionnel / gouvernance — non CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-166 — Endpoint /api/admin/promotional-offers

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/promotional-offers` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/promotional-offers |
| **API** | GET `/api/admin/promotional-offers` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-167 — Endpoint /api/admin/purchases/notifications

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/purchases/notifications` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/purchases/notifications |
| **API** | GET `/api/admin/purchases/notifications` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-168 — Endpoint /api/admin/purchases/recommendations

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/purchases/recommendations` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/purchases/recommendations |
| **API** | GET `/api/admin/purchases/recommendations` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-169 — Endpoint /api/admin/restaurant-tables

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/restaurant-tables` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/restaurant-tables |
| **API** | GET `/api/admin/restaurant-tables` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-170 — Endpoint /api/admin/staff

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/staff` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/staff |
| **API** | GET `/api/admin/staff` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-171 — Endpoint /api/admin/supplier-invoices

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/supplier-invoices` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/supplier-invoices |
| **API** | GET `/api/admin/supplier-invoices` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-172 — Endpoint /api/admin/users

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/users` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/users |
| **API** | GET `/api/admin/users` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-173 — Endpoint /api/admin/variants

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/variants` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/variants |
| **API** | GET `/api/admin/variants` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-174 — Endpoint /api/ai/coordinator

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/ai/coordinator` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/ai/coordinator |
| **API** | GET `/api/ai/coordinator` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-175 — Endpoint /api/ai/memory

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/ai/memory` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/ai/memory |
| **API** | GET `/api/ai/memory` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-176 — Endpoint /api/ai/sentiment

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/ai/sentiment` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/ai/sentiment |
| **API** | GET `/api/ai/sentiment` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-177 — Endpoint /api/caisse/external-income

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/external-income` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/external-income |
| **API** | GET `/api/caisse/external-income` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-178 — Endpoint /api/caisse/guest-sessions

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/guest-sessions` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/guest-sessions |
| **API** | GET `/api/caisse/guest-sessions` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-179 — Endpoint /api/deliveries

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/deliveries` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/deliveries |
| **API** | GET `/api/deliveries` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-180 — Endpoint /api/event-reservations

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/event-reservations` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/event-reservations |
| **API** | GET `/api/event-reservations` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-181 — Endpoint /api/events

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/events` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/events |
| **API** | GET `/api/events` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-182 — Endpoint /api/events/private

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/events/private` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/events/private |
| **API** | GET `/api/events/private` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-183 — Endpoint /api/events/tickets

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/events/tickets` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/events/tickets |
| **API** | GET `/api/events/tickets` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-184 — Endpoint /api/expenses

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/expenses` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/expenses |
| **API** | GET `/api/expenses` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-185 — Endpoint /api/invoices

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/invoices` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/invoices |
| **API** | GET `/api/invoices` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-186 — Endpoint /api/orders

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/orders` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/orders |
| **API** | GET `/api/orders` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-187 — Endpoint /api/products

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/products` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/products |
| **API** | GET `/api/products` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-188 — Endpoint /api/reservations

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/reservations` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/reservations |
| **API** | GET `/api/reservations` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-189 — Endpoint /api/staff/cash-register-movements

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/staff/cash-register-movements` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/staff/cash-register-movements |
| **API** | GET `/api/staff/cash-register-movements` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-190 — Endpoint /api/table-alerts

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/table-alerts` dans le SI Jannat Bloudan. |
| **Acteurs** | CLIENT |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/table-alerts |
| **API** | GET `/api/table-alerts` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-191 — Endpoint /api/admin/menu-homepage

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/menu-homepage` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/menu-homepage |
| **API** | GET `/api/admin/menu-homepage` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-192 — Endpoint /api/admin/categories

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/categories` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/categories |
| **API** | POST `/api/admin/categories` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-193 — Endpoint /api/admin/categories/reorder

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/categories/reorder` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/categories/reorder |
| **API** | POST `/api/admin/categories/reorder` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-194 — Endpoint /api/admin/products

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/products` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/products |
| **API** | POST `/api/admin/products` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-195 — Endpoint /api/admin/products/reorder

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/products/reorder` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/products/reorder |
| **API** | POST `/api/admin/products/reorder` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-196 — Endpoint /api/admin/products/upload-image

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/products/upload-image` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/products/upload-image |
| **API** | POST `/api/admin/products/upload-image` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-197 — Endpoint /api/admin/purchases/recommendations/generate

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/purchases/recommendations/generate` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/purchases/recommendations/generate |
| **API** | POST `/api/admin/purchases/recommendations/generate` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-198 — Endpoint /api/admin/upload-image

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/upload-image` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/upload-image |
| **API** | POST `/api/admin/upload-image` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-199 — Endpoint /api/ai/event-planner

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/ai/event-planner` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/ai/event-planner |
| **API** | POST `/api/ai/event-planner` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-200 — Endpoint /api/ai/loyalty

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/ai/loyalty` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/ai/loyalty |
| **API** | POST `/api/ai/loyalty` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

