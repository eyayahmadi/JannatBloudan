# Métadonnées de l'analyse — Version Zéro

**Date d'analyse** : 29 novembre 2026  
**Analyste** : extraction automatique assistée (lecture seule du dépôt)  
**Objet** : Projet de Fin d'Études — spécialité Business Intelligence — restaurant Jannat Bloudan

---

## 1. Identification de la version analysée

| Élément | Valeur |
|---------|--------|
| Branche Git | `main` |
| Commit HEAD enregistré (dernier commit **committé**) | `85398e9a83da02f40367976da879c45b97550e92` |
| Message | `feat: microservices, BI/DataOps/MLOps, CI and PFE validation suite` |
| Horodatage commit | 2026-11-29 15:32:26 +0100 |
| Remote | `origin/main` (aligné sur le commit ci-dessus **avant** modifications locales) |
| État working tree | **Nombreuses modifications non commitées** (code, docs, scripts, artefacts ML) |

### 1.1 Implication pour le mémoire

Le rapport V0 décrit l'état **effectif du working tree au moment de l'analyse**, en signalant explicitement les éléments présents uniquement dans les fichiers modifiés ou non suivis (ex. : export MLflow-compatible, panneau conformité DE, scripts campagne finale). Pour une soutenance « gelée », indiquer soit le commit `85398e9`, soit un commit de clôture ultérieur **après** commit manuel par l'étudiant.

### 1.2 Modifications locales détectées (catégories)

- **Sécurité & finance** : durcissement caisse, Stripe, uploads, `lib/security/hardening.ts`, tests `test:financial`
- **Ops Hub** : charge utile DataOps/MLOps/MLflow/fiscal (`lib/ops/devops-dataops-mlops.ts`, `FiscalCompliancePanel.tsx`)
- **Validation** : dossier étendu `docs/final-validation/*`, SBOM, rapports charge/E2E
- **Non suivi** : `lib/compliance/`, `lib/mlops/mlflow-compatible.ts`, campagnes `validation:campaign`, etc.

Aucune de ces modifications n'a été appliquée ou annulée dans le cadre de cette mission.

---

## 2. Politique d'analyse respectée

- Aucune modification du code applicatif, des dépendances, de la base, Docker, Jenkins, `.env`.
- Aucun `npm run test:*`, build, migration ou script à effets de bord exécuté pendant la rédaction V0.
- Les affirmations **vérifiées par le fichier source** sont citées avec chemin relatif au dépôt.
- Les affirmations issues de `docs/final-validation/*` sont traitées comme **preuves de campagne locale** sauf si contredites par l'inspection directe (ex. : décompte tests recoupé avec `TEST-CAMPAIGN-INVENTORY.md`).

---

## 3. Méthodologie (phases A → E)

| Phase | Réalisation |
|-------|-------------|
| **A — Découverte** | Arborescence, 108 `page.tsx`, 167 `route.ts`, 5 microservices, 227 fichiers `lib/`, 96 scripts SQL, CI `.github/workflows/ci-cd.yml`, `Jenkinsfile`, `docker-compose.yml` |
| **B — Domaines** | Parcours commande (QR → stations → caisse), catalogue, BI, caisse/fiscalité DE, IA/agents, microservices |
| **C — Consolidation** | Inventaire FUNC-*, table des APIs, croisement rôles (`lib/auth/roles.ts`) |
| **D — Rédaction V0** | Fichiers de ce répertoire |
| **E — Complétude** | Voir [10-AUDIT-COMPLETUDE-PHASE-E.md](./10-AUDIT-COMPLETUDE-PHASE-E.md) |

---

## 4. Périmètre fonctionnel mesuré (ordres de grandeur vérifiables)

| Artefact | Quantité (inspection) |
|----------|------------------------:|
| Pages App Router (`app/**/page.tsx`) | 108 |
| Routes API (`app/api/**/route.ts`) | 167 |
| Microservices npm (`services/*/package.json`) | 5 (auth, menu, order, reservation, api-gateway) |
| Fichiers bibliothèque métier (`lib/**`) | 227+ |
| Scripts SQL (`scripts/*.sql` + `supabase/migrations`) | 96 fichiers SQL répertoriés |
| Tests Node agrégés (`npm run test:all`) | **76** (selon `TEST-CAMPAIGN-INVENTORY.md`) |
| Scénarios Playwright documentés | **80** (2 fichiers × 4 navigateurs) |
| Rôles applicatifs canoniques | 8 + 2 legacy (`lib/auth/roles.ts`) |
| Stations de production | 3 (`KITCHEN`, `BAR`, `SHISHA`) |

---

## 5. Séparation des sources d'information

| Type | Traitement |
|------|------------|
| **Code source** | Vérité d'implémentation |
| **Docs `final-validation`** | Preuves de campagne et verdicts (à dater) |
| **Contexte restaurant / terrain** | Fourni par l'étudiant dans le prompt maître — **non inventé** dans les chapitres métier |
| **`docs/DATABASE_SCHEMA.sql`** | Schéma de référence / conception générique ; le déploiement réel s'appuie sur scripts `scripts/0*.sql` et migrations Supabase partielles |

---

## 6. Blocages externes documentés (non résolus par l'analyse)

- Référence projet Supabase `cddqfgiffgaztgkrcyep` : diagnostic **NXDOMAIN** / tenant introuvable (`docs/final-validation/SUPABASE-DIAGNOSTIC-LATEST.md`).
- TSE certifiée BSI (KassenSichV) : **non intégrée** ; panneau de préparation DE sans signature simulée (`lib/compliance/de-fiscal-readiness.ts`).
- ESLint : script `npm run lint` présent mais binaire non listé en `devDependencies` (état **BLOCKED** dans readiness).