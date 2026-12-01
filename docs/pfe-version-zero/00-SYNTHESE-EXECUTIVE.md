# 00 — Synthèse Exécutive du Projet PFE : Jannat Bloudan

**Domaine** : Ingénierie Informatique — Spécialité **Business Intelligence (BI)**  
**Établissement concerné** : Restaurant **Jannat Bloudan** (*Mainzer Str. 35, 99089 Erfurt, Thüringen, Allemagne*) `[CODE VÉRIFIÉ : lib/site-config.ts]`  
**Ancrage dépôt (lecture seule)** : branche `main`, commit `HEAD` `85398e9a83da02f40367976da879c45b97550e92` (`95` commits historiques + `84` modifications locales de finalisation non commitées analysées en l'état).

---

## 1. Positionnement du projet

Le projet **Jannat Bloudan** dépasse largement la création d'un site vitrine de restauration. Né d'une immersion professionnelle réelle en Allemagne `[DÉCLARÉ PAR L'ÉTUDIANTE]` — marquée par l'exploitation initiale de fichiers Excel, d'échanges WhatsApp et de procédures manuelles — il formalise la **conception, le développement progressif, l'exploitation et l'industrialisation d'un système d'information intégré (ERP · POS · QR · KDS · Caisse · BI · DataOps · MLOps · Multi-Agents IA · Microservices · DevSecOps)**.

Sa vocation centrale, au cœur de la spécialité **Business Intelligence**, consiste à **relier sans rupture la donnée transactionnelle produite au quotidien en salle, en cuisine et en caisse à une chaîne décisionnelle gouvernée, prédictive et augmentée par l'IA**.

---

## 2. Chiffres clés vérifiés directement dans le dépôt

| Dimension | Mesure exacte extraite du code source | Statut de preuve |
|---|---|---|
| **Surface Frontend** | **108 pages** Next.js 16.4.6 App Router (`200+` composants UI, `23` domaines) · **4 langues** (FR/EN/DE/AR + RTL) | Implémenté et vérifié dans le code |
| **Surface API Backend** | **167 fichiers `route.ts`** exposant **227 handlers HTTP** (`103 GET`, `86 POST`, `22 PATCH`, `4 PUT`, `12 DELETE`) | Implémenté et vérifié dans le code |
| **Microservices Découplés** | **5 services Fastify/TS** (`api-gateway`, `auth-service`, `menu-service`, `order-service`, `reservation-service`) + **RabbitMQ** (`jannat.orders` + DLQ) | Implémenté avec preuve live (`test:microservices:fault` PASS) |
| **Persistance PostgreSQL / Supabase** | **96 fichiers SQL**, **114 tables**, **27 fonctions/RPC**, **226 index**, **28 vues**, **70 politiques RLS**, **64 triggers**, `pgvector` (1536d) | Implémenté dans les scripts SQL (DB distante locale `NXDOMAIN` à reconnecter) |
| **Business Intelligence & DataOps** | BI Studio (`5` KPI × `8` dimensions × `10` graphiques, BCG Menu Engineering, NLG) · Lignage DataOps (`14` nœuds, `13` arcs) · Réconciliation `±0,02 €` + dérive cumulée | Implémenté avec preuves d'exécution (`test:bi` 5/5, `test:dataops` 7/7) |
| **MLOps & IA Multi-Agents** | Modèle **Seasonal OLS Ridge v2.1** (split 3-way 58/14/18 j + Rolling-Origin CV 4 plis + export MLflow JSON) · **24 pages/routes IA** · AgentOps v2.2 (RBAC outils `read_only`, anti-injection directe & indirecte) | Implémenté avec preuves locales (`test:mlops` 5/5, `test:agentops` 6/6) |
| **Sécurité & Supply Chain** | `npm audit --omit=dev` : **`0 Critical / 0 High`** (4 moderate transitifs `google-gax`) · CSP + HSTS · Stripe rate-limit/idempotence · Magic bytes uploads · Audit SHA-256 · **SBOM CycloneDX 1.5 (`435` composants)** | Implémenté avec preuves (`test:devsecops` 5/5, `test:security` 15/15, `test:financial` 6/6) |
| **Qualité & Performance** | **`76 / 76` tests auto PASS** · Couverture V8 cœur **`97,56 %` lignes / `100 %` fonctions** · **`96 / 100` E2E Playwright** (5 profils dont WebKit 26.4) · Charge locale **`10 461` req (`0 %` erreur)** | Preuves d'exécution locales archivées |

---

## 3. Contributions majeures à valoriser devant le jury

1. **Unification opérationnelle** : source unique du catalogue synchronisée temps réel (`no-store` + `BroadcastChannel` + `invalidateMenuCache()`) sur 6 canaux (Admin, Public, QR, Serveur, POS, Livraison) + KDS 3 stations (Cuisine, Bar, Chicha) avec tickets thermiques bilingues FR/AR.
2. **Rigueur financière & transparence réglementaire allemande** : arithmétique en centimes entiers (`HT + TVA === TTC` à 19 % et 7 %, V8 100 %), encaissements fractionnés idempotents, crédits clients, OCR factures fournisseurs et matrice fiscale allemande honnête (`lib/compliance/de-fiscal-readiness.ts`) sans simulation fictive de TSE BSI.
3. **Chaîne BI → DataOps → MLOps → AgentOps complète** : au lieu d'un dashboard déconnecté ou d'un chatbot non contrôlé, les données ERP sont réconciliées, scorées en qualité 4D, visualisées dynamiquement, prédites avec validation temporelle glissante sans fuite de données, puis exposées à des agents IA gouvernés par RBAC outils et défense anti-injection indirecte.
4. **Honnêteté scientifique** : séparation stricte entre données réelles, benchmarks synthétiques et fixtures isolées ; documentation transparente des limites (référence Supabase locale `NXDOMAIN`, ~19 routes `/api/ai/*` secondaires sans garde `requireRoles` interne, absence de TSE certifiée BSI pour la prod allemande, absence locale de Jenkins/Docker/ESLint).

---

## 4. Plan du dossier documentaire `docs/pfe-version-zero/` (15 livrables)

| Fichier | Contenu principal |
|---|---|
| `00-SYNTHESE-EXECUTIVE.md` | Présente synthèse globale et repères clés |
| `01-RAPPORT-PFE-VERSION-ZERO.md` | Version Zéro complète et rédigée du rapport PFE (avec sommaire et emplacements de figures) |
| `02-INVENTAIRE-FONCTIONNEL-EXHAUSTIF.md` | Inventaire détaillé de toutes les fonctionnalités (avec règles, pré/postconditions, code, sécurité, état) |
| `03-ARCHITECTURE-ET-MICROSERVICES.md` | Architectures logique, applicative, physique, microservices, RabbitMQ et coexistence hybride |
| `04-DOCUMENTATION-BACKEND-ET-API.md` | Architecture interne backend, algorithmes, patterns observés et catalogue des 167 routes API + 27 RPC |
| `05-DICTIONNAIRE-DE-DONNEES.md` | Persistance PostgreSQL/Supabase, 114 tables, colonnes clés, 226 index, 28 vues, 70 RLS, 64 triggers |
| `06-FINANCE-BI-DATA-IA.md` | Formules financières, catalogue KPI BI, DataOps, MLOps et distinction BI/Stat/ML/IA générative |
| `07-DEVOPS-SECURITE-DEPLOIEMENT.md` | CI/CD (Jenkinsfile, GitHub Actions), Docker, Vercel, OWASP, SBOM, monitoring et DRP |
| `08-TESTS-QUALITE-VALIDATION.md` | Matrice de validation complète, distinction tests/couverture V8, E2E WebKit, charge et ISO/IEC 25010 |
| `09-HISTORIQUE-MAINTENANCE.md` | Analyse réelle des 95 commits Git et classification des 4 types de maintenance |
| `10-DIAGRAMMES-ET-CAPTURES.md` | Spécifications + sources Mermaid UML/Architecture et checklist complète des captures |
| `11-MATRICE-DE-TRACABILITE.md` | Correspondance Besoins → Fonctionnalités → Frontend → API → SQL → Sécurité → Tests |
| `12-INFORMATIONS-A-COMPLETER.md` | Questions précises à l'étudiante, contradictions relevées et actions manuelles |
| `13-BIBLIOGRAPHIE-ET-SOURCES.md` | Sources officielles vérifiées et références académiques à confirmer |
| `14-FICHE-TECHNIQUE-SOUTENANCE.md` | Guide technique de défense et 20 questions exigeantes de jury avec réponses rigoureuses |
