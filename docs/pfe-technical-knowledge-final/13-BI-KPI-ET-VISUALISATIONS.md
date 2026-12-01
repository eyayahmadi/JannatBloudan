# 13 — Business Intelligence, KPI, Matrice BCG, Visualisations & NLG

> Source unique vérifiée : `lib/bi/bi-engine.ts` (`915` lignes, couverture V8 **97,27 %**), `app/api/admin/bi/route.ts` et `app/admin/bi/page.tsx`.

---

## 1. Architecture Analytique & Granularité
- **Endpoint** : `GET /api/admin/bi?period={today|7d|30d|90d}&channel={all|qr|server|pos|delivery}&station={all|KITCHEN|BAR|SHISHA}` (protégé par `requireRoles(["ADMIN", "STAFF"])`).
- **8 tables ERP collectées** : `orders`, `order_items`, `products`, `payments`, `expenses`, `ingredients`, `restaurant_tables`, `reservations`.
- **Mode de repli transparent** : si Supabase est injoignable, `buildDemoBiPayload()` génère un jeu cohérent explicitement marqué `source: "demo-fallback"` (vs `source: "supabase"`).
- **Exports** : tableau analytique détaillé + export CSV côté `/admin/bi`.

---

## 2. Catalogue des 5 Métriques (`BI_METRICS`) & KPI Exécutifs (`BiKpiSummary`)

| KPI / Métrique | ID Code | Formule exacte implémentée | Sources | Limites / Garde-fous |
|---|---|---|---|---|
| **Chiffre d'affaires TTC (€)** | `revenue` | $\sum_{o \notin \text{cancelled}} o.\text{total}$ | `orders` | Exclut commandes annulées |
| **Volume de commandes** | `orders` | $|\{o \in \text{orders} : o.\text{status} \neq \text{cancelled}\}|$ | `orders` | — |
| **Panier moyen (€)** | `avgBasket` | $\text{orders} > 0 \;?\; \operatorname{round}_2(\text{revenue} / \text{orders}) : 0$ | `orders` | Garde division par zéro |
| **Quantités vendues** | `quantity` | $\sum \text{order\_items.quantity}$ | `order_items` | — |
| **Marge brute estimée (€ / %)** | `estimatedMargin` | Coût matière / dépenses (`totalRevenue * ratio - expenses` ou coûts ingrédients) | `orders`, `expenses`, `products` | Estimation tant que 100 % des fiches recettes ne sont pas renseignées |
| **Variation période (%)** | `pctDelta(cur, prev)` | $\text{prev} \le 0 \;?\; (\text{cur} > 0 ? 100 : 0) : \operatorname{round}_1(\frac{\text{cur} - \text{prev}}{\text{prev}} \times 100)$ | Comparaison N vs N-1 | Garde `prev <= 0` |
| **Taux d'annulation (%)** | `cancellationRatePct` | $\operatorname{round}_2(\frac{N_{\text{cancelled}}}{\max(1, N_{\text{total}})} \times 100)$ | `orders` | Déclenche alerte BI si `>= 5 %` |
| **Occupation tables (%)** | `tableOccupancyPct` | $\operatorname{round}_1(\frac{N_{\text{activeTables}}}{\max(1, N_{\text{totalTables}})} \times 100)$ | `restaurant_tables` | Instantané temps réel |

---

## 3. Les 8 Dimensions d'Analyse (`BI_DIMENSIONS`)
| Dimension | ID | Catégorie | Granularité |
|---|---|---|---|
| Évolution par jour | `day` | `temporal` | Jour `YYYY-MM-DD` |
| Heures de pointe | `hour` | `temporal` | Tranches horaires `0h–23h` |
| Jours de la semaine | `weekday` | `temporal` | Lundi (`0`) → Dimanche (`6`) |
| Catégories du menu | `category` | `catalog` | `categories.slug` |
| Produits | `product` | `catalog` | `products.id` (+ quadrant BCG) |
| Canaux ERP | `channel` | `operations` | `qr`, `server`, `pos`, `delivery` |
| Stations KDS | `station` | `operations` | `KITCHEN`, `BAR`, `SHISHA` |
| Modes de paiement | `paymentMethod` | `finance` | `card`, `cash`, `online`, `wallet`, `hospitality` |

---

## 4. Les 10 Visualisations (`BI_CHARTS`), 6 Presets & Moteur de Recommandation (`recommendChartType`)
Implémentées avec **Recharts `2.15.4`** (`area`, `line`, `bar`, `horizontalBar`, `donut`, `composed`, `scatter`, `radar`, `heatmap`, `table`) et 6 raccourcis métier (`BI_PRESETS` : `revenue-trend`, `channel-mix`, `peak-heatmap`, `menu-matrix`, `category-rank`, `station-load`).

| Dimension sélectionnée | Condition Métrique | Graphique recommandé | Alternatives proposées |
|---|---|---|---|
| `day` | `avgBasket` | **`line`** | `area`, `bar`, `table` |
| `day` | Autres métriques | **`composed`** (CA barres + Vol. courbe) | `area`, `bar`, `line`, `table` |
| `hour` | Toutes | **`area`** | `bar`, `heatmap`, `line`, `table` |
| `weekday` | Toutes | **`bar`** | `radar`, `heatmap`, `composed`, `table` |
| `product` | `revenue` ou `estimatedMargin` | **`scatter`** (Matrice BCG) | `horizontalBar`, `bar`, `table` |
| `product` | Autres | **`horizontalBar`** | `scatter`, `bar`, `table` |
| `category` | Toutes | **`horizontalBar`** | `donut`, `radar`, `composed`, `table` |
| `channel` / `paymentMethod` | Toutes | **`donut`** | `bar`, `horizontalBar`, `composed`, `table` |
| `station` | Toutes | **`bar`** | `donut`, `composed`, `radar`, `table` |

---

## 5. Matrice BCG *Menu Engineering* (`classifyMenuEngineering`), Heatmap & NLG
1. **Matrice BCG (`lib/bi/bi-engine.ts:463-480`)** : calcule les moyennes $\bar{Q} = \frac{1}{n}\sum q_i$ et $\bar{R} = \frac{1}{n}\sum r_i$, puis affecte chaque plat :
   - **`star`** : $q_i \ge \bar{Q} \land r_i \ge \bar{R}$ (à promouvoir en tête de menu QR)
   - **`plowhorse`** : $q_i \ge \bar{Q} \land r_i < \bar{R}$ (fort volume, optimiser prix/coût)
   - **`puzzle`** : $q_i < \bar{Q} \land r_i \ge \bar{R}$ (forte contribution, booster visibilité)
   - **`dog`** : $q_i < \bar{Q} \land r_i < \bar{R}$ (candidat au retrait ou refonte)
   *(Note méthodologique : l'implémentation croise `quantity × revenue` ; la variante canonique Kasavana & Smith croise `quantity × marge unitaire` — évolution aisée dès complétude des fiches recettes.)*
2. **Heatmap d'affluence (`BiHeatmapCell`)** : matrice **7 jours (`Lun..Dim`) × 6 tranches de 2 h (`11h–13h` à `21h–23h`) = 42 cellules** `(orders, revenue)`.
3. **Moteur de Décisions (`generateBiDecisions`, max 6)** : règles déterministes sur ruptures stock, pic horaire (`sharePct >= 18 %` → priorité `high`), Star BCG, catégorie faible (`sharePct < 8 %`), taux d'annulation (`>= 5 %`) et ratio dépenses/CA (`> 45 %`).
4. **Génération Narrative (`buildExecutiveNarrative`)** : synthétise en français naturel (NLG déterministe sans hallucination LLM) commandes, CA, delta %, panier moyen, produit phare, canal leader, pic horaire et marge brute estimée.

- **Diagrammes associés** : `diagrammes/data-bi/BI-02-bi-studio-bcg-nlg.mmd`, `diagrammes/architecture/ARCH-09-decisionnelle.mmd`.
- **Tests** : `npm run test:bi` (**5/5 PASS**, V8 **97,27 %**).
