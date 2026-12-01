# Inventaire fonctionnel exhaustif — partie 3/6

Entrées : 40 · Total catalogue : 234

## PAGE-81 — Interface /events/create

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/events/create` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/events/create/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-82 — Interface /events

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/events` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/events/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-83 — Interface /events/tickets/:code

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/events/tickets/:code` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/events/tickets/:code/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-84 — Interface /events/:eventId/book

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/events/:eventId/book` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/events/:eventId/book/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-85 — Interface /events/:eventId/participate

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/events/:eventId/participate` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/events/:eventId/participate/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-86 — Interface /kitchen/orders

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/kitchen/orders` dans le SI Jannat Bloudan. |
| **Acteurs** | KITCHEN, BAR, SHISHA |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/kitchen/orders/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-87 — Interface /kitchen

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/kitchen` dans le SI Jannat Bloudan. |
| **Acteurs** | KITCHEN, BAR, SHISHA |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/kitchen/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-88 — Interface /login

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/login` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/login/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-89 — Interface /menu

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/menu` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/menu/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-90 — Interface /

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-91 — Interface /pos

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/pos` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/pos/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-92 — Interface /pos/tables

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/pos/tables` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/pos/tables/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-93 — Interface /reservation/my-reservations

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/reservation/my-reservations` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/reservation/my-reservations/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-94 — Interface /reservation

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/reservation` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/reservation/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-95 — Interface /server

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/server` dans le SI Jannat Bloudan. |
| **Acteurs** | SERVER |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/server/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-96 — Interface /server/tables

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/server/tables` dans le SI Jannat Bloudan. |
| **Acteurs** | SERVER |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/server/tables/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-97 — Interface /server/walk-in

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/server/walk-in` dans le SI Jannat Bloudan. |
| **Acteurs** | SERVER |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/server/walk-in/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-98 — Interface /server/:tableId/menu

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/server/:tableId/menu` dans le SI Jannat Bloudan. |
| **Acteurs** | SERVER |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/server/:tableId/menu/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-99 — Interface /server/:tableId/menu/:category

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/server/:tableId/menu/:category` dans le SI Jannat Bloudan. |
| **Acteurs** | SERVER |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/server/:tableId/menu/:category/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-100 — Interface /server/:tableId

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/server/:tableId` dans le SI Jannat Bloudan. |
| **Acteurs** | SERVER |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/server/:tableId/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-101 — Interface /shisha/orders

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/shisha/orders` dans le SI Jannat Bloudan. |
| **Acteurs** | KITCHEN, BAR, SHISHA |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/shisha/orders/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Indirecte** (alimente les faits) |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-102 — Interface /shisha

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/shisha` dans le SI Jannat Bloudan. |
| **Acteurs** | KITCHEN, BAR, SHISHA |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/shisha/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-103 — Interface /signup

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/signup` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/signup/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-104 — Interface /table/:tableId/bill

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/table/:tableId/bill` dans le SI Jannat Bloudan. |
| **Acteurs** | CLIENT |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/table/:tableId/bill/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Élevée** |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-105 — Interface /table/:tableId/menu

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/table/:tableId/menu` dans le SI Jannat Bloudan. |
| **Acteurs** | CLIENT |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/table/:tableId/menu/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-106 — Interface /table/:tableId/menu/:category

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/table/:tableId/menu/:category` dans le SI Jannat Bloudan. |
| **Acteurs** | CLIENT |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/table/:tableId/menu/:category/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-107 — Interface /table/:tableId/order

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/table/:tableId/order` dans le SI Jannat Bloudan. |
| **Acteurs** | CLIENT |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/table/:tableId/order/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-108 — Interface /table/:tableId

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/table/:tableId` dans le SI Jannat Bloudan. |
| **Acteurs** | CLIENT |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/table/:tableId/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-109 — Endpoint /api/admin/audit-logs

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/audit-logs` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/audit-logs |
| **API** | GET `/api/admin/audit-logs` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-110 — Endpoint /api/admin/bi

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/bi` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/bi |
| **API** | GET `/api/admin/bi` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Module décisionnel / gouvernance — non CRUD. |
| **Contribution BI** | **Élevée** |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-111 — Endpoint /api/admin/catalog

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/catalog` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/catalog |
| **API** | GET `/api/admin/catalog` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-112 — Endpoint /api/admin/ingredients

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/ingredients` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/ingredients |
| **API** | GET `/api/admin/ingredients` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-113 — Endpoint /api/admin/mlops-experiment

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/mlops-experiment` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/mlops-experiment |
| **API** | GET `/api/admin/mlops-experiment` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-114 — Endpoint /api/admin/ops-insights

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/ops-insights` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/ops-insights |
| **API** | GET `/api/admin/ops-insights` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-115 — Endpoint /api/admin/place-summary

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/place-summary` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/place-summary |
| **API** | GET `/api/admin/place-summary` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-116 — Endpoint /api/admin/private-events

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/private-events` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/private-events |
| **API** | GET `/api/admin/private-events` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-117 — Endpoint /api/admin/private-events/upcoming

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/private-events/upcoming` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/private-events/upcoming |
| **API** | GET `/api/admin/private-events/upcoming` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-118 — Endpoint /api/admin/promotions-analytics

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/promotions-analytics` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/promotions-analytics |
| **API** | GET `/api/admin/promotions-analytics` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | **Élevée** |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-119 — Endpoint /api/admin/purchases/reports

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/purchases/reports` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/purchases/reports |
| **API** | GET `/api/admin/purchases/reports` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## API-120 — Endpoint /api/admin/reports-data

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/api/admin/reports-data` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | Consommateur via fetch (pages liées) |
| **Backend** | Handler /api/admin/reports-data |
| **API** | GET `/api/admin/reports-data` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Peut inclure validations métier au-delà du CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

