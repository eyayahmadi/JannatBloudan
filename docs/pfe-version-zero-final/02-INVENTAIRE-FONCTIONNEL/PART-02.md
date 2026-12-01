# Inventaire fonctionnel exhaustif — partie 2/6

Entrées : 40 · Total catalogue : 234

## PAGE-41 — Interface /admin/events/:id/participants

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/events/:id/participants` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/events/:id/participants/page.tsx` |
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

## PAGE-42 — Interface /admin/events/:id/scan

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/events/:id/scan` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/events/:id/scan/page.tsx` |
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

## PAGE-43 — Interface /admin/finance

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/finance` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/finance/page.tsx` |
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

## PAGE-44 — Interface /admin/hr

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/hr` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/hr/page.tsx` |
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

## PAGE-45 — Interface /admin/insights

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/insights` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/insights/page.tsx` |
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

## PAGE-46 — Interface /admin/inventory

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/inventory` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/inventory/page.tsx` |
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

## PAGE-47 — Interface /admin/menu/categories

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/menu/categories` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/menu/categories/page.tsx` |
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

## PAGE-48 — Interface /admin/menu/extras

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/menu/extras` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/menu/extras/page.tsx` |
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

## PAGE-49 — Interface /admin/menu/homepage

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/menu/homepage` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/menu/homepage/page.tsx` |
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

## PAGE-50 — Interface /admin/menu

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/menu` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/menu/page.tsx` |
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

## PAGE-51 — Interface /admin/menu/products

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/menu/products` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/menu/products/page.tsx` |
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

## PAGE-52 — Interface /admin/menu/recommendations

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/menu/recommendations` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/menu/recommendations/page.tsx` |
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

## PAGE-53 — Interface /admin/menu/variants

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/menu/variants` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/menu/variants/page.tsx` |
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

## PAGE-54 — Interface /admin/offers

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/offers` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/offers/page.tsx` |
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

## PAGE-55 — Interface /admin/ops-hub

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/ops-hub` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/ops-hub/page.tsx` |
| **Backend** | Routes API associées au parcours UI |
| **API** | `—` |
| **Données** | Tables selon domaine — voir `05-DICTIONNAIRE-DE-DONNEES.md` |
| **Algorithmes** | Si BI/MLOps/IA : voir `06-MECANISMES-SCIENTIFIQUES.md` |
| **Sécurité** | RBAC Supabase + garde routes admin ; RLS PostgreSQL |
| **Tests** | Campagne `test:all` / E2E selon domaine (`08-TESTS`) |
| **vs CRUD** | Module décisionnel / gouvernance — non CRUD. |
| **Contribution BI** | — |
| **Confiance** | [C] Route ou page présente dans le dépôt au 2026-11-29. |
| **Valorisation rapport** | Voir `31-VALORISATION` et matrice `34`. |

## PAGE-56 — Interface /admin

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/page.tsx` |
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

## PAGE-57 — Interface /admin/promotions

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/promotions` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/promotions/page.tsx` |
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

## PAGE-58 — Interface /admin/purchases

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/purchases` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/purchases/page.tsx` |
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

## PAGE-59 — Interface /admin/qr

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/qr` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/qr/page.tsx` |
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

## PAGE-60 — Interface /admin/reductions

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/reductions` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/reductions/page.tsx` |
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

## PAGE-61 — Interface /admin/reports

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/reports` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/reports/page.tsx` |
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

## PAGE-62 — Interface /admin/settings

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/settings` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/settings/page.tsx` |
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

## PAGE-63 — Interface /admin/staff

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/staff` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/staff/page.tsx` |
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

## PAGE-64 — Interface /admin/supplier-intelligence

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/supplier-intelligence` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/supplier-intelligence/page.tsx` |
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

## PAGE-65 — Interface /admin/supplier-invoices

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/supplier-invoices` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/supplier-invoices/page.tsx` |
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

## PAGE-66 — Interface /admin/tables-qr

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/tables-qr` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/tables-qr/page.tsx` |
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

## PAGE-67 — Interface /admin/taxes

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/taxes` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/taxes/page.tsx` |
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

## PAGE-68 — Interface /admin/users

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/admin/users` dans le SI Jannat Bloudan. |
| **Acteurs** | ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/admin/users/page.tsx` |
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

## PAGE-69 — Interface /auth/confirm

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/auth/confirm` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/auth/confirm/page.tsx` |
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

## PAGE-70 — Interface /bar/orders

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/bar/orders` dans le SI Jannat Bloudan. |
| **Acteurs** | KITCHEN, BAR, SHISHA |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/bar/orders/page.tsx` |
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

## PAGE-71 — Interface /bar

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/bar` dans le SI Jannat Bloudan. |
| **Acteurs** | KITCHEN, BAR, SHISHA |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/bar/page.tsx` |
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

## PAGE-72 — Interface /caisse

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/caisse` dans le SI Jannat Bloudan. |
| **Acteurs** | CASHIER, ADMIN |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/caisse/page.tsx` |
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

## PAGE-73 — Interface /cashier/dashboard

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/cashier/dashboard` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/cashier/dashboard/page.tsx` |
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

## PAGE-74 — Interface /delivery/checkout

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/delivery/checkout` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/delivery/checkout/page.tsx` |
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

## PAGE-75 — Interface /delivery/dashboard

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/delivery/dashboard` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/delivery/dashboard/page.tsx` |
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

## PAGE-76 — Interface /delivery/orders

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/delivery/orders` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/delivery/orders/page.tsx` |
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

## PAGE-77 — Interface /delivery

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/delivery` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/delivery/page.tsx` |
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

## PAGE-78 — Interface /delivery/track/:orderId

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/delivery/track/:orderId` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/delivery/track/:orderId/page.tsx` |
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

## PAGE-79 — Interface /driver

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/driver` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/driver/page.tsx` |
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

## PAGE-80 — Interface /driver/:orderId

| Champ | Détail |
|-------|--------|
| **Objectif** | Fournir l'accès métier à `/driver/:orderId` dans le SI Jannat Bloudan. |
| **Acteurs** | À préciser selon route |
| **Besoin métier** | Digitalisation du processus associé (voir chapitre contexte AS-IS à confirmer par l'étudiante). |
| **Valeur ajoutée** | Centralisation, traçabilité, cohérence multicanal (vs outils manuels historiques). |
| **Règles métier** | Implémentées dans handlers `app/` et `lib/` — **lire le fichier source** pour le détail. |
| **Scénario nominal** | Acteur autorisé ouvre la route → action métier → persistance PostgreSQL si applicable. |
| **Scénarios alternatifs** | Erreur validation (400), non authentifié (401), interdit (403), indisponibilité DB (500). |
| **Frontend** | `app/driver/:orderId/page.tsx` |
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

