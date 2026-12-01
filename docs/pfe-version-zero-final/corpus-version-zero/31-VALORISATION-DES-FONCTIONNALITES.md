# 31 — Valorisation Exhaustive des Fonctionnalités et des Contributions Techniques Invisibles

**Objectif** : Identifier comment présenter chaque fonctionnalité — y compris celles qui paraissent simples côté interface — comme une **véritable contribution d'ingénierie informatique spécialisée en Business Intelligence**, bien au-delà d'un simple développement CRUD.  
**Légende de traçabilité** : `[CONFIRMÉ CODE]` · `[CONFIRMÉ DOC]` · `[DÉCLARÉ ÉTUDIANTE]` · `[À CONFIRMER]` · `[PROPOSITION]`.

---

## Partie I — Hiérarchisation Multi-Dimensions & Placement Stratégique dans le Rapport

*Échelle d'intensité : `★★★` (majeur / différenciateur) · `★★` (important) · `★` (complémentaire) · `—` (non concerné).*

| Bloc fonctionnel | Métier | Technique | Scientifique (BI/ML) | Transfo. digitale | Financier | Sécurité / Qualité | Originalité | Placement recommandé dans le mémoire |
|---|---|---|---|---|---|---|---|---|
| **1. BI Studio interactif + Matrice BCG + NLG** (`lib/bi/bi-engine.ts`) | ★★★ | ★★★ | ★★★ | ★★★ | ★★ | ★★ | ★★★ | **Section approfondie (Chapitre BI — cœur de spécialité)** |
| **2. DataOps : Lignage 14 nœuds, Qualité 4D & Réconciliation cumulée** (`lib/dataops/lineage.ts`, `Ops Hub`) | ★★★ | ★★★ | ★★★ | ★★★ | ★★★ | ★★★ | ★★★ | **Section approfondie (Chapitre BI / DataOps)** |
| **3. MLOps Prévision des ventes v2.1 (Split 3-way, Rolling CV 4 plis, Drift, MLflow JSON)** (`lib/ml/sales-forecast-model.ts`) | ★★ | ★★★ | ★★★ | ★★ | ★★ | ★★ | ★★★ | **Section approfondie (Chapitre MLOps / BI prédictive)** |
| **4. Ingénierie Caisse, TVA centimes 19 %/7 %, Split, Crédits & Matrice fiscale DE** (`lib/tax/`, `lib/caisse/`, `lib/compliance/`) | ★★★ | ★★★ | ★ | ★★★ | ★★★ | ★★★ | ★★★ | **Section approfondie (Chapitre Finance & Automatisation)** |
| **5. Multi-Agents IA, RAG `pgvector` & AgentOps v2.2 (Outils `read_only` + Anti-injection indirecte)** (`lib/ai/agentops.ts`) | ★★ | ★★★ | ★★★ | ★★ | ★ | ★★★ | ★★★ | **Section approfondie (Chapitre IA Gouvernée)** |
| **6. Chaîne temps réel QR → Routage KDS 3 stations → Tickets bilingues FR/AR** (`lib/print/`, `/api/stations/*`) | ★★★ | ★★★ | ★ | ★★★ | ★★ | ★★ | ★★★ | **Section approfondie (Chapitre Réalisation Opérationnelle)** |
| **7. Source unique du catalogue & Sync temps réel multicanal** (`BroadcastChannel` + `no-store` + i18n 4 langues/RTL) | ★★★ | ★★★ | ★ | ★★★ | ★★ | ★★ | ★★ | **Sous-section transversale dédiée (problème réel résolu)** |
| **8. OCR IA Factures Fournisseurs & Matching Ingrédients** (`lib/supplier-invoices/extract.ts`) | ★★★ | ★★★ | ★★ | ★★★ | ★★★ | ★★ | ★★★ | **Sous-section dédiée (pont Achats ↔ Finance ↔ IA)** |
| **9. Architecture hybride 5 Microservices Fastify + RabbitMQ + Isolation `503`** (`services/*`) | ★ | ★★★ | ★ | ★★ | — | ★★★ | ★★ | **Section Architecture (positionnement hybride honnête)** |
| **10. DevSecOps, Hardening OWASP, Audit SHA-256 & SBOM CycloneDX 1.5** (`lib/security/hardening.ts`) | ★★ | ★★★ | ★ | ★★ | ★★★ | ★★★ | ★★★ | **Section Sécurité & Qualité Logicielle** |
| **11. Événements publics/privés, Billetterie QR, Liste d'attente & Devis** (`/api/events/*`) | ★★ | ★★ | ★ | ★★★ | ★★ | ★★ | ★★ | **Regroupé dans § Gestion Commerciale** |
| **12. Livraison, Paiement Stripe durci & Suivi GPS Leaflet** (`/delivery`, `/driver`) | ★★ | ★★ | — | ★★★ | ★★ | ★★★ | ★★ | **Regroupé dans § Canaux de Vente** |
| **13. Gestion tables (Fusion, Transfert, Sous-sessions convives, Nettoyage)** | ★★★ | ★★ | — | ★★★ | ★★ | ★★ | ★★ | **Regroupé dans § Opérations Salle** |
| **14. Fidélité, Avis, A/B Tests, Bootstrap Admin & Scripts outillage menu** | ★ | ★★ | ★ | ★★ | ★ | ★★ | ★ | **Annexes techniques (sans alourdir le corps du mémoire)** |

---

## Partie II — Valorisation Académique Détaillée des Fonctionnalités Majeures (Au-delà du CRUD)

### V-01 — BI Studio Interactif, Recommandation de Visualisations & Matrice BCG `[CONFIRMÉ CODE]`
- **Problème métier** : Un gérant de restaurant ne sait ni écrire de requêtes SQL ni interpréter des tableaux bruts Excel ; il a besoin de répondre en quelques secondes à *« Quel canal rapporte le plus ce week-end ? Quels plats génèrent du volume sans marge ? »*.
- **Ce qui le distingue d'un CRUD / dashboard statique** : Moteur analytique pur (`lib/bi/bi-engine.ts`) combinant **5 KPI × 8 dimensions × 10 types de graphiques**, fonction heuristique `recommendChartType(dimension, metric)` guidant le choix visuel, classification économique **Menu Engineering BCG** (`classifyMenuEngineering` → *Stars / Plowhorses / Puzzles / Dogs*) et génération narrative **NLG** (`generateBiDecisions`).
- **Preuves & Sécurité** : `/api/admin/bi` (`requireRoles(["ADMIN", "STAFF"])`), `test:bi` **5/5 PASS**, couverture V8 **97,27 % lignes / 100 % fonctions**.
- **Comment le présenter dans le rapport** : Comme le **point de convergence de la spécialité BI**, démontrant comment la donnée ERP brute est transformée en décision managériale actionnable (prix, mise en avant, retrait de plats).

### V-02 — DataOps : Graphe de Lignage, Qualité 4D & Réconciliation Financière Anti-Masquage `[CONFIRMÉ CODE]`
- **Problème métier** : Des KPI BI ou des prévisions ML alimentés par des commandes dupliquées, annulées ou non rapprochées des encaissements produisent des décisions fausses.
- **Ce qui le distingue d'un CRUD** : Graphe de lignage explicite de **14 nœuds / 13 arcs** (`lib/dataops/lineage.ts` v2.1) portant classification PII, RBAC et SLA ; déduplication idempotente ; intégrité référentielle (`order_items → orders/products`, `payments → orders`) ; réconciliation financière `±0,02 €` **doublée d'un plafond anti-masquage de dérive cumulée** ($\max(0{,}50\;\text{€},\; 0{,}005 \times N)$) ; empreinte SHA-256 déterministe (`datasetFingerprint`).
- **Preuves** : `test:dataops` **7/7 PASS**, V8 **96,60 %**, rapport archivé `docs/reports/dataops-execution-report.json`.
- **Comment le présenter dans le rapport** : Montrer que **la fiabilité BI commence avant les graphiques**, par un contrôle qualité automatisé et non destructif (lecture seule sur la comptabilité).

### V-03 — MLOps Prévision des Ventes v2.1 (Split 3-way, Rolling-Origin CV, Drift & MLflow JSON) `[CONFIRMÉ CODE]`
- **Problème métier** : Anticiper le chiffre d'affaires et le volume de commandes à 7/14/30 jours pour ajuster les achats frais et le planning salle/cuisine.
- **Ce qui le distingue d'une simple courbe de tendance** :
  - **Zéro fuite temporelle** : split chronologique strict en **3 jeux disjoints** (58 j Train / 14 j Validation pour la sélection Champion vs Rollback / 18 j Test isolé pour l'évaluation finale non biaisée).
  - **Validation temporelle glissante (4 plis × 7 j)** révélant la variance réelle par régime hebdomadaire.
  - **Sélection Champion/Rollback automatique** (`Seasonal OLS Ridge v2.1` vs `Seasonal Naive J-7`), surveillance de dérive (`drift_detected` sur shift ≥ 25 %), persistance versionnée (`data/ml-artifacts/`) et **export JSON compatible MLflow** (`lib/mlops/mlflow-compatible.ts`).
  - **Transparence scientifique** : distinction typée `live_supabase_orders` vs `synthetic_benchmark_90d` affichée jusque dans l'UI `/admin/ai/forecast`.
- **Preuves** : `test:mlops` **5/5 PASS**, V8 **99,49 % lignes / 100 % fonctions**, Test MAE **-49,17 %** (`43,61 €` vs `85,79 €`), Rolling CV **-22,65 %**.

### V-04 — Ingénierie Financière, Caisse Multi-Moyens, Crédits & Préparation Fiscale Allemande `[CONFIRMÉ CODE]`
- **Problème métier** : Éliminer les erreurs d'arrondi TVA, doubles encaissements, écarts de caisse non tracés et pertes de suivi sur les clients à crédit ou sorties espèces.
- **Ce qui le distingue d'un CRUD** : Arithmétique en **centimes entiers** (`lib/tax/calculate-tax.ts`, V8 **100 %**) garantissant $\text{HT} + \text{TVA} \equiv \text{TTC}$ à 19 % et 7 % ; idempotence native sur facture `paid` (`lib/caisse/process-payment.ts`) ; encaissements fractionnés multi-moyens ; gestion complète des comptes clients à crédit (`lib/credit/process-credit.ts`, RPC `recompute_invoice_credit_state`) ; audit SHA-256 sanitisé (`lib/caisse/audit.ts`) ; matrice fiscale allemande honnête (`lib/compliance/de-fiscal-readiness.ts`) exposant sans artifice l'écart vers la TSE BSI.
- **Comment le présenter dans le rapport** : Comme une démonstration de **rigueur comptable et d'éthique d'ingénieur** (aucune fausse TSE simulée).

### V-05 — OCR IA de Factures Fournisseurs & Rapprochement Stock `[CONFIRMÉ CODE]`
- **Problème métier** : La saisie manuelle des factures fournisseurs (PDF/papier) est chronophage et empêche le calcul à jour des coûts matières.
- **Ce qui le distingue d'un simple upload** : Extraction structurée JSON par LLM (`lib/supplier-invoices/extract.ts`) restituant `supplier_name`, `invoice_number`, lignes quantités/unités/prix/TVA et `extraction_confidence ∈ [0, 1]`, suivie d'un algorithme de matching automatique vers la table `ingredients` (`match.ts`) et d'une validation humaine explicite (`/validate`).
- **Contribution BI** : Alimente la dimension **coûts/achats** indispensable au calcul de marge réelle et à `/admin/supplier-intelligence`.

### V-06 — Chaîne Opérationnelle QR → KDS Multi-Stations → Tickets Thermiques Bilingues `[CONFIRMÉ CODE]`
- **Problème métier** : Coordonner sans erreur une cuisine arabophone/francophone, un bar et un poste chicha lors des pics jusqu'à 02h00 du matin.
- **Ce qui le distingue d'un CRUD** : Déclenchement automatique du routage par station via triggers SQL (`auto_dispatch_station`), gestion d'états complète (Accept / Advance / Refuse / Refuse-Bulk / Replace), et génération de **tickets thermiques bilingues FR/AR sans prix** (`lib/print/kitchen-ticket.ts`, `test:prep-ticket` **7/7 PASS**).

### V-07 — Synchronisation Temps Réel Multicanal & i18n 4 Langues (RTL) `[CONFIRMÉ CODE]`
- **Problème métier** : Une modification de prix ou de rupture en administration devait se propager instantanément vers 5 autres interfaces et 4 langues sans empoisonner les traductions.
- **Ce qui le distingue d'un CRUD** : Architecture anti-cache (`no-store` + `CDN-Cache-Control: no-store`), `invalidateMenuCache()`, bus temps réel inter-onglets `BroadcastChannel` + `storage` (`lib/realtime/bus.ts`), stock par défaut `100`, priorité aux dictionnaires statiques sur le cache machine (`lib/i18n/context.tsx`), recherche Unicode `NFD` sans accents, bascule automatique `dir="rtl"` (`test:menu-i18n` **7/7 PASS**).

### V-08 — Système Multi-Agents IA & Gouvernance AgentOps v2.2 `[CONFIRMÉ CODE]`
- **Problème métier** : Exploiter l'IA générative et la mémoire RAG sans exposer de secrets, de données comptables ni subir de prompt injection.
- **Ce qui le distingue d'un chatbot standard** : Défense à 4 niveaux (RLS DB + RBAC HTTP + **registre outils `read_only` `AGENT_TOOL_REGISTRY`** + guardrails directs/indirects `sanitizeUntrustedContextData` + masquage sortie `validateAgentOutput`), registre de prompts signés SHA-256 (`v2.2.0`), repli déterministe garanti et traces `agent_executions` (`test:agentops` **6/6 PASS**, V8 **97,67 %**).

---

## Partie III — Catalogue des Contributions Techniques Invisibles (À Mettre en Valeur !)

Ces **12 mécanismes internes** sont invisibles sur une capture d'écran classique, mais font la différence entre un projet étudiant standard et un mémoire **Mention Excellence** :

| # | Mécanisme invisible vérifié dans le code | Emplacement exact | Intérêt ingénieur & Comment le valoriser |
|---|---|---|---|
| **I-01** | **64 Triggers & 27 Fonctions RPC PostgreSQL** | `scripts/03-...`, `10-stations.sql`, `31-client-credit...` | Déporte l'intégrité critique au plus près de la donnée (`enforce_client_role_on_signup`, `decrement_stock_for_order`, `auto_dispatch_station`, `recompute_invoice_credit_state`). |
| **I-02** | **70 Politiques Row Level Security (RLS)** | Scripts SQL migrations | Défense en profondeur au niveau ligne SQL, indépendante du frontend. |
| **I-03** | **Arithmétique centimes entiers (`toCents`/`fromCents`)** | `lib/tax/calculate-tax.ts` | Élimine les erreurs flottantes IEEE 754 sur les factures. |
| **I-04** | **Idempotence paiement caisse & `Idempotency-Key` Stripe** | `lib/caisse/process-payment.ts`, `app/api/payments/stripe/route.ts` | Prévient les doubles encaissements sur double-clic ou retry réseau. |
| **I-05** | **Validation binaire magic bytes sur uploads** | `lib/security/hardening.ts` | Bloque les fichiers SVG/HTML malveillants déguisés en `.jpg`/`.png` (OWASP File Upload). |
| **I-06** | **Rate limiter fenêtre glissante borné (`10 000` clés max)** | `lib/security/hardening.ts` | Protège `/api/payments/stripe` contre le *card testing* sans risque de fuite mémoire OOM. |
| **I-07** | **Sanitization récursive & empreinte SHA-256 d'audit** | `lib/caisse/audit.ts`, `lib/security/hardening.ts` | Empêche toute fuite d'IBAN/CVV/tokens dans `audit_logs` et détecte les altérations de séquence. |
| **I-08** | **Plafond anti-masquage de dérive cumulée DataOps** | `lib/dataops/lineage.ts` | Empêche que $N$ micro-écarts de `0,02 €` ne dissimulent une perte financière systématique. |
| **I-09** | **Dead Letter Queue RabbitMQ (`order.events.dlq`)** | `services/order-service/src/events/rabbitmq.ts` | Garantit qu'aucun événement de commande en échec n'est perdu silencieusement. |
| **I-10** | **Isolation de panne `503 UPSTREAM_UNAVAILABLE` + `x-correlation-id`** | `services/api-gateway/src/proxy.ts` | Prouve la résilience interservices en conditions réelles (`test:microservices:fault`). |
| **I-11** | **Encapsulation `<untrusted_data>` anti-injection indirecte** | `lib/ai/agentops.ts`, `app/api/chatbot/route.ts` | Protège le LLM contre des instructions malveillantes cachées dans les avis/souvenirs clients. |
| **I-12** | **SBOM CycloneDX 1.5 déterministe (`435` composants)** | `scripts/generate-sbom.mjs`, `sbom-cyclonedx.json` | Traçabilité Supply Chain moderne alignée sur les standards industriels OWASP. |
