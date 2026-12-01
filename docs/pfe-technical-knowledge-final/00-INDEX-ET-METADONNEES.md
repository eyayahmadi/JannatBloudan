# 00 — Index Général & Métadonnées Techniques de la Base Documentaire Finale

> **Mission** : Extraction définitive, exhaustive et en **lecture seule stricte** de toutes les connaissances techniques, fonctionnelles, architecturales, UML, bases de données, financières, BI, DataOps, MLOps, IA Multi-Agents et DevSecOps du projet **Jannat Bloudan SI**.  
> **Politique d'intégrité** : aucun fichier applicatif, aucune configuration, aucune migration, aucun secret et aucune donnée n'ont été modifiés.

---

## 1. État Exact du Dépôt Analysé

| Métadonnée | Valeur vérifiée |
|---|---|
| **Chemin analysé** | `c:\Users\MSI\Downloads\pfe-main\pfe-main` |
| **Branche Git** | `main` |
| **Commit HEAD** | `85398e9a83da02f40367976da879c45b97550e92` (`85398e9`, **95 commits** historiques) |
| **État de l'arbre de travail** | État local gelé post-clôture technique (`Next.js 16.4.6`, `0 Critical / 0 High`, finalisation DataOps/MLOps/AgentOps/DevSecOps — aucun fichier applicatif modifié durant cette mission documentaire) |
| **Date d'extraction** | `2026-11-29` |
| **Établissement cible** | **Jannat Bloudan** — Mainzer Str. 35, 99089 Erfurt, Thüringen, Allemagne (`https://jannat-bloudan.vercel.app`) |
| **Preuves d'extraction automatique** | Dossier `preuves/` (`extraction-summary.json`, `pages-inventory.json`, `apis-exact-audit.json`, `sql-schema-inventory.json`, `deep-audit-facts.json`, `internals-audit.json`) |

---

## 2. Chiffres Clés Vérifiés et Réconciliés (Source de Vérité Unique)

| Dimension | Comptage brut / antérieur | **Comptage net vérifié** | Source de preuve |
|---|---:|---:|---|
| Pages Next.js (`app/**/page.tsx`) | 108 | **108** (+ 12 layouts, 198 composants, 2 hooks, 1 contexte) | `preuves/pages-inventory.json` |
| Bibliothèques métier (`lib/`) | 52 dossiers | **225 fichiers** répartis en **53 dossiers** | `preuves/lib-inventory.json` |
| Routes API Next.js (`app/api/**/route.ts`) | 167 / 227 | **167 fichiers** / **227 handlers HTTP** (`116` protégées serveur, `51` publiques/sans garde) | `preuves/apis-exact-audit.json` |
| Microservices Fastify | 5 services (ports 4000-4004 erronés) | **5 services** (**28 endpoints**) sur ports réels **`8080`, `3001`, `3002`, `3003`, `3004`** + RabbitMQ `5672/15672` | `docker-compose.yml` + `services/` |
| Scripts SQL analysés | 96 | **96 scripts SQL** | `preuves/sql-schema-inventory.json` |
| Tables PostgreSQL | 134 brutes | **114 tables nettes uniques** (`0` supprimée) · **212 clés étrangères** | `preuves/sql-schema-inventory.json` |
| Fonctions SQL / RPC | 41 brutes | **27 fonctions uniques** | `preuves/deep-audit-facts.json` |
| Triggers PostgreSQL | 64 bruts | **50 triggers uniques** `(table, nom)` | `preuves/sql-schema-inventory.json` |
| Vues SQL | 26 brutes | **18 vues uniques** | `preuves/deep-audit-facts.json` |
| Politiques RLS | 63 brutes (70 estimées) | **60 politiques uniques** sur **35 tables RLS activées** | `preuves/deep-audit-facts.json` |
| Index PostgreSQL | 226 bruts | **194 index uniques** | `preuves/sql-schema-inventory.json` |
| Rôles RBAC (`lib/auth/roles.ts`) | Contradiction 8 vs 11 rôles | **8 rôles canoniques** (`ADMIN`, `SERVER`, `KITCHEN`, `BAR`, `SHISHA`, `CASHIER`, `DELIVERY`, `CLIENT`) + **2 alias legacy** (`STAFF`→`SERVER`, `CUSTOMER`→`CLIENT`) | `lib/auth/roles.ts` |
| Agents IA enregistrés (`coordinator`) | Variable | **14 agents** (**8 `live`** + **6 `poc`**) + **24 routes `/api/ai/*` & `/api/chatbot`** | `app/api/ai/coordinator/route.ts` |
| Diagrammes éditables livrés | — | **46 diagrammes** (`18` PlantUML `.puml` + `28` Mermaid `.mmd`) | `19-CATALOGUE-DES-DIAGRAMMES.md` |

---

## 3. Navigation des 24 Livrables Obligatoires

| # | Document | Contenu principal |
|---|---|---|
| `00` | `00-INDEX-ET-METADONNEES.md` | Index général, état Git gelé et chiffres réconciliés |
| `01` | `01-INVENTAIRE-FONCTIONNEL-COMPLET.md` | Réconciliation `96/110+/234`, taxonomie et fiches complètes à 26 rubriques |
| `02` | `02-ACTEURS-ET-RBAC.md` | Résolution complète des rôles, alias, bug `STAFF`, matrice Acteur × Fonctionnalité × Serveur × RLS |
| `03` | `03-REGLES-METIER.md` | Règles métier vérifiées par domaine (Catalogue, QR, KDS, Caisse, TVA, Stocks, BI, IA) |
| `04` | `04-ARCHITECTURES-COMPLETES.md` | Les 13 vues architecturales (Prod vs Local vs Configuré vs Cible) + diagrammes |
| `05` | `05-CONCEPTION-UML.md` | Synthèse UML complète : UC, Classes, DSS, DSO, Activité, États-Transitions, Composants, Déploiement, BPMN |
| `06` | `06-SPECIFICATIONS-DES-CAS-UTILISATION.md` | Fiches textuelles détaillées des cas d'utilisation critiques (nominaux, alternatifs, erreurs) |
| `07` | `07-DICTIONNAIRE-DE-DONNEES.md` | Dictionnaire exhaustif des 114 tables, colonnes, 212 FKs, 27 RPC, 50 triggers, 60 RLS, 18 vues, 194 index |
| `08` | `08-MCD-MLD-MPD.md` | MCD global, MCD/ERD par domaine, MLD/MPD, cardinalités justifiées, divergences potentielles |
| `09` | `09-BACKEND-ET-ALGORITHMES.md` | Mécanismes internes, pseudocodes, concurrence, idempotence, cache, temps réel, Design Patterns prouvés |
| `10` | `10-CATALOGUE-API.md` | Catalogue exhaustif des 167 routes Next.js (227 handlers), 28 endpoints Fastify et RPC |
| `11` | `11-INGENIERIE-FINANCIERE.md` | Équations TVA centimes, split, crédits, audit SHA-256, réconciliation, limites fiscales allemandes |
| `12` | `12-DATA-ENGINEERING-ET-DATAOPS.md` | Sources, nettoyage, déduplication, Qualité 4D, Lignage 14 nœuds, Feature Store mémoire |
| `13` | `13-BI-KPI-ET-VISUALISATIONS.md` | 5 KPI, 8 dimensions, 10 graphiques, formules exactes, BCG Menu Engineering, Heatmap 7×6, NLG |
| `14` | `14-IA-ET-SYSTEME-MULTI-AGENT.md` | Analyse critique des 14 agents (8 live / 6 poc), Chatbot, RAG pgvector/Pinecone, Redis, AgentOps v2.2 |
| `15` | `15-ML-ET-MLOPS.md` | Seasonal OLS Ridge v2.1, Shrinkage, Split 3-way, Rolling-Origin CV 4 plis, Drift, MLflow JSON |
| `16` | `16-DEVOPS-DEVSECOPS-AGENTOPS.md` | Jenkinsfile 8 stages, GitHub Actions 3 jobs, Docker Compose, OWASP, SBOM CycloneDX, limites locales |
| `17` | `17-TESTS-ET-PREUVES.md` | 76/76 tests PASS, couverture V8 97,56 %, Playwright 96/100, charge 10 461 req, fault-isolation |
| `18` | `18-MATRICE-DE-TRACABILITE.md` | Chaîne complète Besoin → Acteur → Règle → API → Table → Diagramme → Test |
| `19` | `19-CATALOGUE-DES-DIAGRAMMES.md` | Inventaire des 46 diagrammes (`.puml` / `.mmd`), métadonnées et fichiers sources |
| `20` | `20-CAPTURES-A-REALISER.md` | Plan précis des captures propres à réaliser avant dépôt final (avec règles de masquage PII) |
| `21` | `21-CONTRADICTIONS-ET-LIMITES.md` | Journal honnête de toutes les contradictions résolues et limites techniques constatées dans le code |
| `22` | `22-CONTRIBUTIONS-MANUELLES-A-CONFIRMER.md` | Activités terrain/comptables/manuelles à confirmer par l'étudiante |
| `23` | `23-AUDIT-FINAL-EXHAUSTIVITE.md` | Contrôle qualité final, cohérence croisée, vérification zéro secret et inventaire archive ZIP |
