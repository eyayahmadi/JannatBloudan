# Besoins fonctionnels et non fonctionnels — Jannat Bloudan

**Source** : dépôt `85398e9` · 8 rôles + visiteur anon · 108 pages · 167 API  
**Référence règles** : `03-REGLES-METIER.md` (RM-SEC, RM-CAT, RM-OPS, RM-FIN, RM-DATA…)

---

## 1. Besoins fonctionnels (BF)

### 1.1 Vitrine, compte client et accès

| ID | Besoin | Acteurs | Preuve |
|----|--------|---------|--------|
| BF-01 | Consulter le menu multilingue (FR, EN, DE, AR) et le site public | Visiteur, CLIENT | `app/menu`, `/api/menu` |
| BF-02 | S’inscrire et se connecter (compte public → rôle CLIENT uniquement) | CLIENT | signup, `RM-SEC-01` |
| BF-03 | Gérer le compte client (historique, fidélité, notifications) | CLIENT | `app/account/*` |
| BF-04 | Réserver une table | CLIENT | `app/reservation/*` |
| BF-05 | Participer à des événements / billetterie | CLIENT, anon | `app/events/*` |

### 1.2 Commandes multicanales

| ID | Besoin | Acteurs | Preuve |
|----|--------|---------|--------|
| BF-10 | Commander via QR à table (panier → validation) | CLIENT, anon | `POST /api/orders/qr`, RPC |
| BF-11 | Prendre commande serveur (plan de salle, table) | SERVER, ADMIN | `app/server/*`, `/api/orders/server` |
| BF-12 | Commander walk-in / POS | SERVER, CASHIER | `app/pos`, `/api/orders/walk-in` |
| BF-13 | Commander livraison et suivre la tournée | CLIENT, DELIVERY | `app/delivery/*` |
| BF-14 | Valider prix et disponibilité produits côté serveur | Système | `RM-OPS-01`, `validate-order-items` |

### 1.3 Production multi-stations (KDS)

| ID | Besoin | Acteurs | Preuve |
|----|--------|---------|--------|
| BF-20 | Router articles vers cuisine / bar / chicha | Système | trigger, `v_station_queue` |
| BF-21 | Accepter, avancer, refuser, remplacer un article | KITCHEN, BAR, SHISHA | `/api/stations/items/*` |
| BF-22 | Afficher files d’attente temps réel (KDS) | Stations, SERVER | `useRealtimeOrders`, store |
| BF-23 | Imprimer ticket cuisine bilingue FR/AR (sans prix) | Stations | `kitchen-ticket.ts` |

### 1.4 Caisse, finance et conformité

| ID | Besoin | Acteurs | Preuve |
|----|--------|---------|--------|
| BF-30 | Vue caisse : tables, additions, encaissement | CASHIER, ADMIN | `app/caisse`, `/api/caisse/*` |
| BF-31 | Calcul TVA allemande 19 % / 7 % sur prix TTC | Système | `calculate-tax.ts`, `RM-FIN-01` |
| BF-32 | Paiement simple, fractionné, Stripe en ligne | CASHIER, CLIENT | `process-payment`, Stripe |
| BF-33 | Crédit client, offres, remises plafonnées | CASHIER, ADMIN | `RM-FIN-02`, crédit RPC |
| BF-34 | Fusion / transfert / fermeture table, nettoyage | CASHIER, SERVER | caisse + `table-lifecycle` |
| BF-35 | Clôture caisse, mouvements, exports, préparation fiscale DE | CASHIER, ADMIN | Ops Hub, `de-fiscal-readiness` |

### 1.5 Administration et back-office

| ID | Besoin | Acteurs | Preuve |
|----|--------|---------|--------|
| BF-40 | CRUD catalogue (catégories, produits, variantes, modificateurs) | ADMIN | `app/admin/menu/*`, `/api/admin/*` |
| BF-41 | Gestion utilisateurs et rôles (8 types) | ADMIN | `/api/admin/users`, `ASSIGNABLE_ROLES` |
| BF-42 | QR tables, plan salle, personnel | ADMIN | `admin/tables-qr`, `admin/staff` |
| BF-43 | Stocks, achats, factures fournisseurs, OCR | ADMIN | inventory, purchases, supplier-invoices |
| BF-44 | Promotions, offres, événements privés | ADMIN | promotions, private-events |
| BF-45 | Journal d’audit et rapports | ADMIN | `audit-logs`, `admin/reports` |

### 1.6 Business Intelligence, DataOps, MLOps

| ID | Besoin | Acteurs | Preuve |
|----|--------|---------|--------|
| BF-50 | Consulter KPI (revenue, panier, quantités, marge estimée) | ADMIN | BI Studio, `bi-engine.ts` |
| BF-51 | Menu engineering (stars, plowhorses, puzzles, dogs) | ADMIN | `RM-BI-01` |
| BF-52 | Heatmap affluence, recommandation type de graphique | ADMIN | `recommendChartType` |
| BF-53 | Score qualité données, lineage, réconciliation | ADMIN | DataOps, Ops Hub |
| BF-54 | Prévision ventes avec métriques et origine données explicite | ADMIN | MLOps, `ForecastDataOrigin` |

### 1.7 Intelligence artificielle encadrée

| ID | Besoin | Acteurs | Preuve |
|----|--------|---------|--------|
| BF-60 | Chatbot client / assistant admin (lecture seule) | CLIENT, ADMIN | `chatbot`, `agentops.ts` |
| BF-61 | Outils agents limités au read-only (8 outils registre) | Système | `RM-IA-03` |

### 1.8 Option microservices

| ID | Besoin | Acteurs | Preuve |
|----|--------|---------|--------|
| BF-70 | Isoler catalogue / commandes / réservations derrière gateway | Ops [CONFIG] | `docker-compose`, RabbitMQ |

---

## 2. Besoins non fonctionnels (BNF)

### 2.1 Performance et réactivité

| ID | Exigence | Critère observable |
|----|----------|-------------------|
| BNF-01 | Temps réel KDS sans resync redondante | Store unique `realtime-orders-store`, `useSyncExternalStore` |
| BNF-02 | Menu toujours frais | `Cache-Control: no-store` sur `/api/menu`, invalidation BroadcastChannel |
| BNF-03 | Agrégats BI à la demande | Pas de DWH — latence liée au volume PostgreSQL |

### 2.2 Sécurité et confidentialité

| ID | Exigence | Critère observable |
|----|----------|-------------------|
| BNF-10 | RBAC sur routes sensibles | `requireAdmin` (49), `requireRoles` (70) — voir `apis-exact-audit.json` |
| BNF-11 | RLS PostgreSQL | 37 politiques (scripts SQL) |
| BNF-12 | Signup : jamais rôle staff sans admin | `RM-SEC-01` |
| BNF-13 | Paiements : EUR, rate limit, idempotence Stripe | `RM-SEC-04` |
| BNF-14 | Audit caisse sans secrets en clair | Masquage `SENSITIVE_KEY_PATTERN`, hash intégrité |
| BNF-15 | Upload images : magic bytes PNG/JPEG/WebP uniquement | `hardening.ts` |
| BNF-16 | Agents : anti-injection, sortie filtrée, 8 outils read-only | `RM-IA-01` à `03` |
| BNF-17 | En-têtes HTTP sécurité (CSP, HSTS, frame deny…) | `next.config.mjs` |

### 2.3 Disponibilité, résilience et déploiement

| ID | Exigence | Critère observable |
|----|----------|-------------------|
| BNF-20 | Hébergement cloud (app + BDD) | Vercel + Supabase |
| BNF-21 | Microservices optionnels fault-isolated | `test:microservices:fault`, Compose |
| BNF-22 | Mode démo / indisponibilité Supabase documentée | diagnostics NXDOMAIN, limites `21-CONTRADICTIONS` |

### 2.4 Maintenabilité et qualité

| ID | Exigence | Critère observable |
|----|----------|-------------------|
| BNF-30 | TypeScript strict, typage bout en bout | `npm run typecheck` |
| BNF-31 | Campagne tests documentée | **76** Node + **80** E2E Playwright |
| BNF-32 | CI/CD et DevSecOps | GitHub Actions, Jenkinsfile, SBOM |
| BNF-33 | Documentation API et inventaire | 167 fiches, 234 entrées fonctionnelles |

### 2.5 Internationalisation et accessibilité

| ID | Exigence | Critère observable |
|----|----------|-------------------|
| BNF-40 | 4 langues + RTL arabe | i18n, tests E2E RTL |
| BNF-41 | UI accessible (composants Radix) | Radix sur formulaires critiques |
| BNF-42 | Ergonomie mobile (QR, POS) | E2E mobile-chrome, scroll/touch |

### 2.6 Conformité métier et légal (Allemagne)

| ID | Exigence | Critère observable |
|----|----------|-------------------|
| BNF-50 | TVA 19 % / 7 % sur base TTC | Tests `test:tax`, `test:financial` |
| BNF-51 | Traçabilité encaissement (audit) | `audit.ts`, `audit_logs` |
| BNF-52 | Préparation KassenSichV / DSFinV-K **sans** TSE intégrée | Ops Hub, limite explicite `tseSignature: null` |

### 2.7 Traçabilité décisionnelle (spécialité BI)

| ID | Exigence | Critère observable |
|----|----------|-------------------|
| BNF-60 | Pas d’écriture BI/DataOps sur transactions | `RM-DATA-01` |
| BNF-61 | Réconciliation avec plafond d’écart cumulé | `RM-DATA-02` |
| BNF-62 | MLOps : pas de fuite temporelle, origine données déclarée | split chronologique, `synthetic_benchmark_90d` |
| BNF-63 | KPI avec définition et limites documentées | `13-BI-KPI-ET-VISUALISATIONS.md` |

---

## 3. Contraintes (contexte projet)

- Restaurant en **Allemagne** (TVA, pas de comptabilité complète/TSE dans le périmètre code).
- **Monolithe** Next.js en exploitation courante ; microservices en **option locale**.
- Pas d’**entrepôt décisionnel** séparé dans la version actuelle.
- Données réelles cloud : état à confirmer terrain (`22-CONTRIBUTIONS-MANUELLES-A-CONFIRMER.md`).

---

## 4. Synthèse chiffrée (mémoire)

| Catégorie | Volume |
|-----------|--------|
| Besoins fonctionnels listés ci-dessus | **~45** macro-besoins (BF-01…BF-70) |
| Inventaire détaillé pages + API | **234** entrées |
| Besoins non fonctionnels | **~25** (BNF-01…BNF-63) |
| Règles métier codées référencées | **RM-*** dans `03-REGLES-METIER.md` |