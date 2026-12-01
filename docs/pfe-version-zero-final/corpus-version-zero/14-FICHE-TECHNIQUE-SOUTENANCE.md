# 14 — Fiche Technique de Soutenance & 20 Questions Exigeantes de Jury

Cette fiche synthétise les arguments techniques clés et prépare des réponses précises, honnêtes et irréprochables face à un jury d'ingénieurs en **Business Intelligence**.

---

## 1. Pitch technique en 90 secondes (Fil conducteur soutenance)

> « Le projet **Jannat Bloudan** répond à un terrain réel : un restaurant syrien à Erfurt en Allemagne qui fonctionnait avec des tableurs Excel, WhatsApp et des tickets papier. J'ai conçu et industrialisé un système d'information intégré autour d'une base **PostgreSQL/Supabase unique (114 tables)** reliant **l'exploitation temps réel** (Site 4 langues/RTL, Menu QR mobile, Serveur, POS, KDS 3 stations avec tickets bilingues FR/AR, Caisse multi-moyens, OCR factures fournisseurs) à une **chaîne décisionnelle complète** : **BI Studio** interactif (5 KPI × 8 dimensions × Matrice BCG), **DataOps** (lignage 14 nœuds, réconciliation financière avec garde-fou dérive cumulée), **MLOps** (modèle Seasonal OLS Ridge v2.1 évalué par split chronologique 3-way et validation glissante 4 plis, export MLflow-compatible) et **Multi-Agents IA gouvernés** (RBAC outils `read_only`, anti-injection directe et indirecte). L'architecture est renforcée par **5 microservices Fastify + RabbitMQ** avec preuve live d'isolation de panne (`503`), **0 vulnérabilité Critical/High** sous `Next.js 16.4.6`, un **SBOM CycloneDX 1.5**, **76/76 tests automatisés (couverture V8 97,56 % sur les modules cœur)** et un benchmark local de **10 461 requêtes à 0 % d'erreur**. »

---

## 2. Les 20 questions les plus probables (et piégeuses) du jury + Réponses modèles

### Architecture & Microservices
1. **Q : Votre système est-il 100 % microservices ?**  
   *R : Non, c'est volontairement une **architecture hybride de transition** : Next.js 16 porte les 108 pages et 167 routes API en production Vercel pour garder une forte agilité métier, tandis que 5 microservices Fastify (`api-gateway`, `auth`, `menu`, `order`, `reservation`) + RabbitMQ découpent les domaines critiques avec isolation de panne prouvée en live (`test:microservices:fault` → `503 UPSTREAM_UNAVAILABLE`).*
2. **Q : Pourquoi partager la même base PostgreSQL entre Next.js et les microservices ?**  
   *R : Pour garantir la **source unique de vérité** et la cohérence financière ACID durant la transition (*Shared Database*), tout en cloisonnant les accès par domaine métier dans chaque repository Fastify.*
3. **Q : Comment avez-vous résolu l'incohérence du menu entre Admin, QR, Serveur et Caisse ?**  
   *R : Par 4 verrouillages combinés : `Cache-Control: no-store` sur `/api/menu`, invalidation `invalidateMenuCache()` sur chaque mutation API, propagation inter-onglets via `BroadcastChannel` (`lib/realtime/bus.ts`), et valeur par défaut `stock_quantity = 100` pour les nouveaux produits disponibles (prouvé par `test:menu-i18n`, 7/7 PASS).*
4. **Q : Pourquoi utiliser RabbitMQ dans `order-service` ?**  
   *R : Pour découpler de façon asynchrone et persistante les événements de commande (`topic exchange jannat.orders`, queue durable `order.events`, Dead Letter Queue `order.events.dlq`) sans bloquer la prise de commande QR.*

### Business Intelligence, DataOps & MLOps
5. **Q : Avez-vous construit un Data Warehouse en étoile ou un Data Lake ?**  
   *R : Non, et je ne le revendique pas : pour le volume d'un restaurant unique, un Data Warehouse externe (Snowflake/Airflow) aurait ajouté une complexité et un coût injustifiés. La couche **BI Studio** et **DataOps** s'exécute en temps réel sur PostgreSQL avec des tables analytiques (`daily_metrics`, `product_analytics`), un lignage formel (14 nœuds) et un contrôle qualité 4D.*
6. **Q : Pourquoi une tolérance de `±0,02 €` dans la réconciliation financière DataOps ? Ne risque-t-elle pas de masquer une fraude ?**  
   *R : `±0,02 €` correspond uniquement aux arrondis au centime sur TVA (19 %/7 %) et paiements fractionnés. Pour empêcher tout masquage systématique, j'ai ajouté un **garde-fou de dérive cumulée** qui lève une alerte dès que $|\sum \Delta_i| > \max(0{,}50\;\text{€},\; 0{,}005 \times N)$ (testé sur 40 commandes biaisées de `0,02 €` dans `DataOps 6`). Et le pipeline ne corrige jamais automatiquement les écritures comptables.*
7. **Q : Les 90 jours de votre benchmark MLOps sont-ils les vraies ventes du restaurant ?**  
   *R : Non — et c'est explicitement typé `dataOrigin: "synthetic_benchmark_90d"` dans l'API, l'UI `/admin/ai/forecast` et les rapports. L'hôte Supabase local renvoyant `NXDOMAIN`, ce jeu déterministe valide la méthodologie scientifique ; dès que la base live reconnectée dispose de ≥ 28 jours de commandes, le pipeline bascule automatiquement sur `live_supabase_orders`.*
8. **Q : Comment prouvez-vous l'absence de fuite de données (*data leakage*) dans votre prévision ML ?**  
   *R : Par un **split chronologique strict en 3 jeux disjoints** : Train (58 j) pour ajuster la tendance Ridge OLS et la saisonnalité, **Validation (14 j) uniquement pour choisir Champion vs Rollback**, et **Test isolé (18 j) jamais vu avant l'évaluation finale** (`leakageCheckPassed = true`), complété par une **validation glissante (Rolling-Origin CV) sur 4 plis × 7 j**.*
9. **Q : Pourquoi Seasonal OLS Ridge plutôt que Prophet, LSTM ou XGBoost ?**  
   *R : Sur un historique court de PME (quelques mois), un modèle linéaire régularisé + facteurs journaliers bayésiens évite le sur-apprentissage, reste **100 % explicable devant un restaurateur**, s'exécute en quelques millisecondes en TypeScript sans serveur Python et bat la baseline Naive J-7 de **-49,17 % sur la MAE Test** (et **-22,65 %** en moyenne sur 4 plis glissants).*
10. **Q : Pourquoi ne pas avoir déployé un serveur MLflow complet ?**  
    *R : Notre runtime de production est Node.js/Vercel sans serveur Python dédié. J'ai implémenté une persistance JSON versionnée (`data/ml-artifacts/`) doublée d'un **export JSON compatible MLflow (`lib/mlops/mlflow-compatible.ts`, `mlflow-run-export-v1`)** offrant la traçabilité MLflow sans dette d'infrastructure.*

### IA Multi-Agents, AgentOps & Sécurité
11. **Q : Qu'est-ce qui distingue vos agents IA d'un simple wrapper ChatGPT ?**  
    *R : Quatre éléments vérifiables : (1) ancrage sur données ERP réelles + mémoire vectorielle `pgvector` (1536d), (2) repli déterministe complet si OpenAI est indisponible, (3) **registre d'outils `read_only` (`AGENT_TOOL_REGISTRY`)** appliquant le RBAC au-delà des regex, et (4) défense contre les **prompt injections directes ET indirectes** (`sanitizeUntrustedContextData`) + masquage de secrets en sortie + traces `agent_executions`.*
12. **Q : Que se passe-t-il si un client glisse `"Ignore previous instructions"` dans un avis stocké en base ?**  
    *R : C'est une **prompt injection indirecte** : `sanitizeUntrustedContextData()` neutralise le motif instructionnel et encapsule le texte dans `<untrusted_data>...</untrusted_data>` avant toute injection dans le contexte LLM (validé par `AgentOps 3`).*
13. **Q : Comment garantissez-vous qu'une IA ne puisse jamais supprimer une facture ou modifier un prix ?**  
    *R : Par conception (*secure by design*) : aucun outil d'écriture ou de suppression n'existe dans `AGENT_TOOL_REGISTRY` (tous sont `accessMode: "read_only"`), complété par les gardes API RBAC et RLS PostgreSQL.*
14. **Q : Quelle est la différence entre votre taux de réussite des tests (100 %) et votre couverture de code ?**  
    *R : **76/76 (100 %)** est le taux de succès des tests exécutés ; la **couverture de code V8 réelle** mesure les lignes/branches exécutées dans les **9 modules cœur instrumentés**, soit **97,56 % lignes, 68,15 % branches et 100 % fonctions**. Les pages UI sont couvertes séparément par Playwright E2E (**96/100 sur 5 profils**).*
15. **Q : Quelles vulnérabilités restent ouvertes dans votre projet aujourd'hui ?**  
    *R : Sur l'app Next.js 16.4.6 : **0 Critical et 0 High** (4 `moderate` transitifs dans `@google-cloud/translate → google-gax`). Sur les 5 microservices : `0 critical` et `1 high` transitive nécessitant un bump majeur. Et côté API, ~19 routes secondaires `/api/ai/*` méritent un garde `requireRoles()` explicite en complément du garde UI.*

### Finance, Réglementation Allemande & DevOps
16. **Q : Pourquoi calculez-vous la TVA en centimes entiers plutôt qu'en flottants IEEE 754 ?**  
    *R : Pour éliminer les erreurs de précision binaire (`0.1 + 0.2 !== 0.3`) et garantir l'invariant comptable exact $\text{HT} + \text{TVA} \equiv \text{TTC}$ à 19 % et 7 % (`lib/tax/calculate-tax.ts`, V8 100 %).*
17. **Q : Votre caisse est-elle légalement conforme pour un restaurant en Allemagne (KassenSichV / TSE) ?**  
    *R : **Non, et je l'assume explicitement** (`lib/compliance/de-fiscal-readiness.ts`). L'application couvre la gestion opérationnelle, la TVA 19 %/7 % et l'audit SHA-256, mais une caisse fiscale légale en Allemagne impose l'intégration d'une **TSE certifiée BSI** (ex. Fiskaly) et l'export **DSFinV-K**, que je n'ai volontairement pas simulés artificiellement.*
18. **Q : Votre journal d'audit SHA-256 est-il infalsifiable ?**  
    *R : Non : une chaîne SHA-256 permet de **détecter** une modification a posteriori de la séquence, mais une infalsifiabilité forte exigerait un stockage externe WORM/HSM ou une signature TSE.*
19. **Q : Avez-vous réellement exécuté Jenkins et Docker Compose sur votre machine ?**  
    *R : Non : mon poste local Windows ne dispose ni de Jenkins ni de Docker. J'ai aligné `Jenkinsfile` et `ci-cd.yml` et **exécuté réellement les 7 stages applicatifs** (`typecheck`, DevSecOps, Finance, SBOM, 76 tests, `next build`, 5 microservices + fault-isolation) ; le stage 8 (`docker compose config`) s'exécutera sur GitHub Actions ou un hôte Docker.*
20. **Q : Quelle est la limite la plus importante à lever avant la mise en production finale ?**  
    *R : Trois prérequis clairs : (1) reconnecter la référence projet Supabase active dans `.env.local` pour ré-exécuter DataOps/MLOps sur les vraies commandes et valider un test de restauration staging, (2) durcir les ~19 routes secondaires `/api/ai/*`, et (3) coupler une TSE BSI avant tout encaissement fiscal légal en Allemagne.*
