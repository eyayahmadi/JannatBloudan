# Chapitre 7 — Bilan Critique, Limites Assumées, Perspectives et Annexes

## 1. Bilan critique : limites, anomalies résiduelles et contradictions relevées

Conformément aux exigences de rigueur scientifique (et sans rien dissimuler), l'audit en lecture seule du dépôt a mis en évidence **7 limites ou points de vigilance réels** qu'il est recommandé d'assumer ouvertement devant le jury :

| # | Constat factuel relevé dans le dépôt | Gravité | Analyse & Action recommandée |
|---|---|---|---|
| **L1** | **Base Supabase locale inaccessible (`NXDOMAIN`)** : `aws-1-eu-west-1.pooler.supabase.com` répond en IPv4 mais rejette `postgres.cddqfgiffgaztgkrcyep` (*tenant not found*) et `cddqfgiffgaztgkrcyep.supabase.co` n'existe plus en DNS | **Haute (externe)** | Mettre à jour `.env.local` avec la référence projet Supabase active puis re-exécuter `db:test-connection`, `dataops:audit` et `/api/ai/forecast` sur données réelles (≥ 28 j). |
| **L2** | **Conformité fiscale caisse allemande (KassenSichV / TSE / DSFinV-K)** non certifiée | **Haute (prod DE)** | Hors périmètre PFE académique ; ne jamais exploiter `/caisse` en caisse fiscale officielle en Allemagne sans intégration d'une **TSE certifiée BSI** (ex. Fiskaly) et avis *Steuerberater*. |
| **L3** | **Commentaire historique hérité dans `lib/tax/calculate-tax.ts` (ligne 15)** : mentionne *"Tunisia restaurant context (19%)"* alors que le restaurant est à Erfurt, Allemagne (où la TVA normale est également 19 % et réduite 7 %) | **Mineure (cosmétique)** | Aucun impact sur les calculs (19 % et 7 % vérifiés au centime près) ; à corriger dans une future passe de nettoyage documentaire post-gel. |
| **L4** | **Outils absents du poste Windows local** : `eslint` (non présent dans `devDependencies`), `docker`, `jenkins`, `k6` | **Moyenne (env local)** | Compensé localement par `tsc --noEmit` strict, `test:devsecops` et `scripts/load-test.mjs` ; les workflows GitHub Actions et `Jenkinsfile` exécuteront `docker compose config` sur un runner Linux/Docker. |
| **L5** | **4 vulnérabilités `moderate` transitives app + `1 high / 3 moderate` transitives par microservice** | **Faible à Moyenne** | App principale : **`0 critical / 0 high`** (les 4 moderate proviennent uniquement de `@google-cloud/translate → google-gax`). Microservices : `0 critical`, 1 high transitive nécessitant un bump majeur contrôlé hors période de gel. |
| **L6** | **4 échecs Playwright WebKit (`96/100`) sur `page.reload()`** | **Faible** | Tous les parcours fonctionnels, RTL, mobile 375px/390px et RBAC passent sur WebKit ; les 4 échecs proviennent d'annulations de `fetch` de fond rapportées comme `pageerror` par WebKit lors des rechargements rapides (l'ajout d'`AbortController` sur `PromoBanner` et `DeliveryPromoStrip` réduit déjà ce bruit). |
| **L7** | **Rate limiter Stripe en mémoire locale (`Map` bornée)** et **CSP `'unsafe-inline'`** | **Faible (mono-instance)** | Sur déploiement multi-instances serverless Vercel, migrer le rate limiter vers Upstash Redis / Vercel WAF et évoluer vers des nonces CSP dynamiques. |

---

## 2. Perspectives d'évolution

1. **Court terme (Mise en production commerciale Allemagne)** : reconnexion projet Supabase actif, ré-entraînement MLOps sur commandes réelles (`live_supabase_orders`), test de restauration backup PostgreSQL en staging, intégration **Fiskaly Cloud TSE** + export **DSFinV-K**.
2. **Moyen terme (BI & Data Science avancée)** : enrichissement du modèle de prévision avec des variables exogènes (météo locale d'Erfurt, jours fériés de Thuringe, calendrier d'événements locaux) et comparaison avec modèles de séries temporelles dédiés (Prophet / LightGBM via microservice Python si le volume historique dépasse 12 mois).
3. **Long terme (Scalabilité & Multi-établissements)** : activation complète du mode multi-restaurants (table `restaurants` déjà présente dans le schéma), supervision Prometheus/Grafana/OpenTelemetry et automatisation complète des commandes fournisseurs après validation humaine (*Human-in-the-Loop*).

---

## 3. Références académiques, normatives et techniques

- **OWASP Foundation** — *OWASP Top 10 (2021)*, *OWASP API Security Top 10 (2023)*, *OWASP ASVS v4.0*, *OWASP Top 10 for LLM Applications (2025)*.
- **ISO/IEC 25010** — *Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Product quality model*.
- **W3C** — *Web Content Accessibility Guidelines (WCAG) 2.2*.
- **CycloneDX / OWASP** — *CycloneDX Software Bill of Materials (SBOM) Specification v1.5*.
- **Cadre réglementaire allemand** — *Umsatzsteuergesetz (UStG)*, *Grundsätze zur ordnungsmäßigen Führung und Aufbewahrung von Büchern (GoBD)*, *Kassensicherungsverordnung (KassenSichV)*, *DSFinV-K* et *RGPD / DSGVO (Règlement UE 2016/679)*.
- **Documentation officielle des technologies utilisées** — Next.js 16 (App Router / Turbopack), Fastify, PostgreSQL & `pgvector`, Supabase (Auth/RLS/Realtime), RabbitMQ, Playwright, Recharts, Stripe API.

---

## 4. Annexe A — Index des diagrammes Mermaid prêts pour le mémoire

- **AS-IS, TO-BE (BPMN) & Séquence Acteurs** : [`01-CHAPITRE-1-CONTEXTE-METIER-AS-IS-TO-BE.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/pfe-report-v0/01-CHAPITRE-1-CONTEXTE-METIER-AS-IS-TO-BE.md)
- **Démarche méthodologique 5 cycles** : [`02-CHAPITRE-2-PROBLEMATIQUE-OBJECTIFS-ET-METHODOLOGIE.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/pfe-report-v0/02-CHAPITRE-2-PROBLEMATIQUE-OBJECTIFS-ET-METHODOLOGIE.md)
- **Architecture globale hybride & ERD noyau PostgreSQL** : [`04-CHAPITRE-4-ARCHITECTURE-MICROSERVICES-ET-BDD.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/pfe-report-v0/04-CHAPITRE-4-ARCHITECTURE-MICROSERVICES-ET-BDD.md)
- **Pipeline DataOps & Lignage** : [`05-CHAPITRE-5-BI-DATAOPS-MLOPS-ET-IA-MULTI-AGENTS.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/pfe-report-v0/05-CHAPITRE-5-BI-DATAOPS-MLOPS-ET-IA-MULTI-AGENTS.md)
- **8 diagrammes complémentaires (Microservices, CI/CD, MLOps, Multi-Agents, Observabilité, Sécurité)** : [`docs/final-validation/ARCHITECTURE-FINAL.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/ARCHITECTURE-FINAL.md)

---

## 5. Annexe B — Checklist consolidée des éléments à compléter par l'étudiante

Avant la remise finale du mémoire, merci de compléter exclusivement les éléments contextuels non présents dans le code :
1. **Page de garde & remerciements** : nom complet, école/université, encadrant académique, tuteur entreprise (Jannat Bloudan), année universitaire.
2. **Chapitre 1 (Terrain)** : date d'ouverture du restaurant, capacité exacte, effectif par poste, organigramme, dates de stage/immersion, 2–3 exemples anonymisés d'anciens fichiers Excel/WhatsApp et retours terrain recueillis après déploiement.
3. **Captures d'écran illustrant le mémoire** : suivre [`docs/final-validation/CAPTURES-CHECKLIST.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/CAPTURES-CHECKLIST.md) (16 figures guidées, avec masquage des données personnelles/secrets).
4. **Reconnexion Supabase (si démonstration live sur données réelles)** : actualiser `.env.local` et ajouter un encadré comparatif avec les chiffres live obtenus par `npm.cmd run dataops:audit` et `/admin/ai/forecast`.
