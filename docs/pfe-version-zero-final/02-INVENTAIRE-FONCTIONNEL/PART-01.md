# Inventaire fonctionnel exhaustif — partie 1/6

Entrées : 40 · Total catalogue : 234

## PAGE-1 — Interface /403

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/403` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/403/page.tsx` |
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

## PAGE-2 — Interface /account/history

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/account/history` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/account/history/page.tsx` |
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

## PAGE-3 — Interface /account/loyalty

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/account/loyalty` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/account/loyalty/page.tsx` |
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

## PAGE-4 — Interface /account/notifications

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/account/notifications` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/account/notifications/page.tsx` |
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

## PAGE-5 — Interface /account

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/account` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/account/page.tsx` |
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

## PAGE-6 — Interface /account/reviews

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/account/reviews` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/account/reviews/page.tsx` |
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

## PAGE-7 — Interface /admin/agents

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/agents` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/agents/page.tsx` |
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

## PAGE-8 — Interface /admin/ai/analytics

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/analytics` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/analytics/page.tsx` |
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

## PAGE-9 — Interface /admin/ai/anomalies

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/anomalies` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/anomalies/page.tsx` |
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

## PAGE-10 — Interface /admin/ai/auto-decisions

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/auto-decisions` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/auto-decisions/page.tsx` |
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

## PAGE-11 — Interface /admin/ai/coordinator

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/coordinator` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/coordinator/page.tsx` |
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

## PAGE-12 — Interface /admin/ai/customer-journey

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/customer-journey` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/customer-journey/page.tsx` |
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

## PAGE-13 — Interface /admin/ai/event-planner

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/event-planner` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/event-planner/page.tsx` |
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

## PAGE-14 — Interface /admin/ai/forecast

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/forecast` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/forecast/page.tsx` |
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

## PAGE-15 — Interface /admin/ai/kitchen

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/kitchen` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/kitchen/page.tsx` |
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

## PAGE-16 — Interface /admin/ai/learning

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/learning` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/learning/page.tsx` |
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

## PAGE-17 — Interface /admin/ai/loyalty

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/loyalty` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/loyalty/page.tsx` |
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

## PAGE-18 — Interface /admin/ai/marketing

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/marketing` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/marketing/page.tsx` |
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

## PAGE-19 — Interface /admin/ai/memory

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/memory` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/memory/page.tsx` |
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

## PAGE-20 — Interface /admin/ai/menu-engineering

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/menu-engineering` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/menu-engineering/page.tsx` |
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

## PAGE-21 — Interface /admin/ai/next-gen

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/next-gen` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/next-gen/page.tsx` |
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

## PAGE-22 — Interface /admin/ai

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/page.tsx` |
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

## PAGE-23 — Interface /admin/ai/pricing

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/pricing` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/pricing/page.tsx` |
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

## PAGE-24 — Interface /admin/ai/quality

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/quality` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/quality/page.tsx` |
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

## PAGE-25 — Interface /admin/ai/realtime-ops

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/realtime-ops` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/realtime-ops/page.tsx` |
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

## PAGE-26 — Interface /admin/ai/recommendations

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/recommendations` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/recommendations/page.tsx` |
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

## PAGE-27 — Interface /admin/ai/reservation

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/reservation` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/reservation/page.tsx` |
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

## PAGE-28 — Interface /admin/ai/sentiment

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/sentiment` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/sentiment/page.tsx` |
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

## PAGE-29 — Interface /admin/ai/stock

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/stock` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/stock/page.tsx` |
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

## PAGE-30 — Interface /admin/ai/upsell

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/upsell` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/upsell/page.tsx` |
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

## PAGE-31 — Interface /admin/ai/vision

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ai/vision` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ai/vision/page.tsx` |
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

## PAGE-32 — Interface /admin/audit-log

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/audit-log` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/audit-log/page.tsx` |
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

## PAGE-33 — Interface /admin/bi

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/bi` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/bi/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Module décisionnel / gouvernance — non CRUD. |
| **Contribution BI** | **Élevée** |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-34 — Interface /admin/cash-sorties

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/cash-sorties` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/cash-sorties/page.tsx` |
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

## PAGE-35 — Interface /admin/copilot

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/copilot` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/copilot/page.tsx` |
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

## PAGE-36 — Interface /admin/dashboard

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/dashboard` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/dashboard/page.tsx` |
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

## PAGE-37 — Interface /admin/events/calendar

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/events/calendar` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/events/calendar/page.tsx` |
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

## PAGE-38 — Interface /admin/events/new

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/events/new` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/events/new/page.tsx` |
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

## PAGE-39 — Interface /admin/events

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/events` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/events/page.tsx` |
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

## PAGE-40 — Interface /admin/events/private

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/events/private` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/events/private/page.tsx` |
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

