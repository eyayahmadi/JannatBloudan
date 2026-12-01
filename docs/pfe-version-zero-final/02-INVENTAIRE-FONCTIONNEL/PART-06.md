# Inventaire fonctionnel exhaustif — partie 6/6

Entrées : 34 · Total catalogue : 234

## API-201 — Endpoint /api/ai/recommendations

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/ai/recommendations` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/ai/recommendations |
| **API** | POST `/api/ai/recommendations` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-202 — Endpoint /api/ai/reservation

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/ai/reservation` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/ai/reservation |
| **API** | POST `/api/ai/reservation` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-203 — Endpoint /api/caisse/batch-pay

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/batch-pay` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/batch-pay |
| **API** | POST `/api/caisse/batch-pay` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-204 — Endpoint /api/caisse/cancel-invoice

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/cancel-invoice` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/cancel-invoice |
| **API** | POST `/api/caisse/cancel-invoice` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-205 — Endpoint /api/caisse/close-table

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/close-table` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/close-table |
| **API** | POST `/api/caisse/close-table` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-206 — Endpoint /api/caisse/closing

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/closing` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/closing |
| **API** | POST `/api/caisse/closing` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-207 — Endpoint /api/caisse/credit/invoice

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/credit/invoice` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/credit/invoice |
| **API** | POST `/api/caisse/credit/invoice` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-208 — Endpoint /api/caisse/credit/payment

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/credit/payment` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/credit/payment |
| **API** | POST `/api/caisse/credit/payment` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-209 — Endpoint /api/caisse/credit/remind

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/credit/remind` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/credit/remind |
| **API** | POST `/api/caisse/credit/remind` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-210 — Endpoint /api/caisse/employee-advance

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/employee-advance` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/employee-advance |
| **API** | POST `/api/caisse/employee-advance` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-211 — Endpoint /api/caisse/invoice-apply-offer

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/invoice-apply-offer` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/invoice-apply-offer |
| **API** | POST `/api/caisse/invoice-apply-offer` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-212 — Endpoint /api/caisse/invoice-hospitality

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/invoice-hospitality` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/invoice-hospitality |
| **API** | POST `/api/caisse/invoice-hospitality` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-213 — Endpoint /api/caisse/invoice-items/cancel

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/invoice-items/cancel` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/invoice-items/cancel |
| **API** | POST `/api/caisse/invoice-items/cancel` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-214 — Endpoint /api/caisse/mark-table-cleaned

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/mark-table-cleaned` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/mark-table-cleaned |
| **API** | POST `/api/caisse/mark-table-cleaned` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-215 — Endpoint /api/caisse/movement-attachment

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/movement-attachment` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/movement-attachment |
| **API** | POST `/api/caisse/movement-attachment` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-216 — Endpoint /api/caisse/payment

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/payment` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/payment |
| **API** | POST `/api/caisse/payment` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-217 — Endpoint /api/caisse/request-payment

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/request-payment` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/request-payment |
| **API** | POST `/api/caisse/request-payment` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-218 — Endpoint /api/caisse/sortie/annuler

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/sortie/annuler` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/sortie/annuler |
| **API** | POST `/api/caisse/sortie/annuler` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-219 — Endpoint /api/caisse/transfer-table

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/transfer-table` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/transfer-table |
| **API** | POST `/api/caisse/transfer-table` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-220 — Endpoint /api/caisse/verify-online-payment

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/verify-online-payment` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/verify-online-payment |
| **API** | POST `/api/caisse/verify-online-payment` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-221 — Endpoint /api/chatbot

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/chatbot` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/chatbot |
| **API** | POST `/api/chatbot` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-222 — Endpoint /api/i18n/translate

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/i18n/translate` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/i18n/translate |
| **API** | POST `/api/i18n/translate` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-223 — Endpoint /api/orders/qr

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/orders/qr` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/orders/qr |
| **API** | POST `/api/orders/qr` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-224 — Endpoint /api/orders/server

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/orders/server` dans le SI Jannat Bloudan. |
| **Acteurs** | SERVER |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/orders/server |
| **API** | POST `/api/orders/server` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-225 — Endpoint /api/orders/walk-in

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/orders/walk-in` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/orders/walk-in |
| **API** | POST `/api/orders/walk-in` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-226 — Endpoint /api/payments/stripe

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/payments/stripe` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/payments/stripe |
| **API** | POST `/api/payments/stripe` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-227 — Endpoint /api/setup/first-admin

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/setup/first-admin` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/setup/first-admin |
| **API** | POST `/api/setup/first-admin` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-228 — Endpoint /api/stations/print-ticket

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/stations/print-ticket` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/stations/print-ticket |
| **API** | POST `/api/stations/print-ticket` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-229 — Endpoint /api/stock/adjust

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/stock/adjust` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/stock/adjust |
| **API** | POST `/api/stock/adjust` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-230 — Endpoint /api/table-sessions/ensure

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/table-sessions/ensure` dans le SI Jannat Bloudan. |
| **Acteurs** | CLIENT |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/table-sessions/ensure |
| **API** | POST `/api/table-sessions/ensure` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-231 — Endpoint /api/translate

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/translate` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/translate |
| **API** | POST `/api/translate` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-232 — Endpoint /api/translate-page

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/translate-page` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/translate-page |
| **API** | POST `/api/translate-page` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-233 — Endpoint /api/caisse/merge-tables

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/caisse/merge-tables` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/caisse/merge-tables |
| **API** | POST `/api/caisse/merge-tables` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-234 — Endpoint /api/reservations/reminders

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/reservations/reminders` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/reservations/reminders |
| **API** | POST `/api/reservations/reminders` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

