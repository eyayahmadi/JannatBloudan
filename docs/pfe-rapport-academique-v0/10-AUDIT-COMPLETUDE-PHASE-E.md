# Audit de complétude — Phase E

**Objectif** : identifier modules, routes ou contributions **non encore** couverts dans la V0 et actions étudiant.

## 1. Couverture confirmée

| Domaine | Statut V0 |
|---------|-----------|
| Pages & API (comptage) | Oui — 06b |
| Inventaire FUNC 110+ | Oui — 06 |
| Rôles & stations | Oui |
| BI / DataOps / MLOps / AgentOps | Oui — 07 |
| Microservices compose | Oui — 03 |
| Tests & readiness | Oui — 08 + refs final-validation |
| Fiscal DE readiness | Oui — 07, 08 |
| MLflow export (WT) | Oui — 07 |

WT = working tree non commité.

## 2. Éléments partiellement couverts

| Élément | Manque | Action |
|---------|--------|--------|
| **Chaque** route `api/ai/*` | Description prompt par agent | Lire chaque `route.ts` pour mémoire annexe |
| **Composants** `components/` (~centaines) | Pas de catalogue UI | Optionnel sauf soutenance UX |
| **Redis** dépendance | Usage exact non tracé V0 | `grep redis` avant mémoire perf |
| **Redis / pdf-parse** | Cas d'usage métier | Inspecter imports |
| **Scripts menu images** (50+ npm) | Hors périmètre PFE narratif | Une phrase « outillage contenu » |
| **e2e** au-delà de 2 specs | Liste complète specs | `e2e/*.spec.ts` inventaire |
| **Services internals** | Contrats OpenAPI | Lire `services/*/src` |

## 3. Modules découverts — à ne pas omettre au jury

- **Crédit client** complet (`lib/credit`, APIs caisse credit)
- **Événements privés** (devis, preparation-items, quotes)
- **Achats urgents & recommendations** purchase AI
- **Table cleaning lifecycle** (SQL 61)
- **Guest sessions** sans compte
- **Supplier intelligence** page admin

Tous référencés dans inventaire FUNC-K et 06b.

## 4. Contradictions doc à harmoniser (mémoire)

1. `FINAL-TECHNICAL-REPORT.md` : 70 tests vs **76** actuels — utiliser `TEST-CAMPAIGN-INVENTORY.md`
2. E2E 96/100 vs 80/80 — clarifier si ancienne campagne multi-projets
3. `DATABASE_SCHEMA.sql` vs schéma réel Supabase
4. Orthographe Jannat / Jannah

## 5. Tranches suivantes d'enrichissement (si V1)

1. **Chapitre état de l'art** (ERP resto, BI, MLOps) — bibliographie externe  
2. **Matrices UML** : cas d'utilisation par rôle (108 pages → 25 cas d'usage)  
3. **Mesures performance** : reproduire chiffres load-test dans chapitre résultats  
4. **Étude UX** : protocole tests utilisateurs staff  
5. **GDPR** : registre traitements (non trouvé dans le dépôt — à rédiger)

## 6. Checklist étudiant avant dépôt mémoire

- [ ] Remplir questions chapitre contexte  
- [ ] Figurer commit exact + tag `pfe-soutenance-2026`  
- [ ] Captures `CAPTURES-CHECKLIST.md`  
- [ ] Corriger Supabase ou annoncer démo mode fixture  
- [ ] Réconcilier chiffres tests avec campagne du jour  
- [ ] Fusionner cette V0 avec second rapport + plan établissement

---

**Verdict Phase E** : la V0 est **suffisante pour démarrer la rédaction finale** ; compléter état de l'art, terrain et UML reste **indispensable** pour viser l'excellence académique.