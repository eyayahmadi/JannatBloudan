# Sections « Réalisation » académiques — texte + emplacements figures

**Usage** : copier-coller dans le mémoire, puis insérer les captures manuelles.

---

## Module A — BI Studio (priorité BI)

### A.1 Fonctionnement et interactions

Le module BI ne se limite pas à l'affichage de graphiques : le moteur `lib/bi/bi-engine.ts` agrège les faits issus des commandes, lignes, paiements et du catalogue selon une **période** (`today` à `90d`) et huit **dimensions** (temps, canal, station, etc.). Avant toute visualisation, les agrégats sont construits en mémoire à partir des jeux filtrés ; la fonction `recommendChartType` propose un type de graphique adapté au couple métrique/dimension (par exemple heatmap pour l'affluence jour×heure). Le composant `BiStudioDashboard.tsx` consomme `GET /api/admin/bi`, protégé par `requireAdmin`.

[FIGURE A.1 — BI Studio : bandeau pipeline ERP → collecte → décision]  
**Légende** : Positionnement du Studio BI dans la chaîne de valeur données du restaurant.  
**Procédure** : `/admin/bi` · rôle ADMIN · période 30d.  
**Montrer** : KPIs, badge source Supabase/demo, onglets graphiques.  
**Masquer** : e-mails, IDs internes.

[FIGURE A.2 — Heatmap affluence jour de semaine × tranche horaire]  
**Légende** : Visualisation de l'affluence pour arbitrer le staffing.  
**Éléments** : échelle couleur, pic visible, filtre période.

### A.2 Analyse technique (sous-partie)

La matrice menu engineering classifie les produits (Stars, Plowhorses, Puzzles, Dogs) par croisement volume et revenu — mécanisme au-delà d'un CRUD produit (`bi-engine.ts`, commentaire L462+).

---

## Module B — DataOps / Ops Hub

### B.1 Fonctionnement

La couche DataOps (`lib/dataops/lineage.ts`) enchaîne déduplication, nettoyage, **réconciliation** commandes/paiements et calcul d'un **score qualité quatre dimensions**. Le tableau de bord Ops Hub agrège ces résultats avec l'état MLOps et, dans la version courante du working tree, l'export compatible MLflow et le rapport de préparation fiscale allemande.

[FIGURE B.1 — Ops Hub onglet DataOps avec score et issues]  
**Procédure** : `/admin/ops-hub` · onglet qualité données.

---

## Module C — Chaîne commande QR et KDS

### C.1 Fonctionnement

Le client compose un panier via `QrTableMenuProvider` ; la soumission appelle `POST /api/orders/qr` qui s'appuie sur des validations (`validate-order-items.ts`) et une persistance transactionnelle côté base (`insert_table_order_with_items` dans `68-qr-order-checkout.sql`). Les postes cuisine/bar/chicha consomment le **même store** (`realtime-orders-store.ts`) via `useSyncExternalStore`, évitant des synchronisations redondantes.

[FIGURE C.1 — Menu QR table avec panier]  
[FIGURE C.2 — StationBoard avec file d'attente et actions accepter/refuser]

**Masquer** : numéros de table réels si sensibles.

---

## Module D — Caisse et TVA

### D.1 Fonctionnement

Les prix catalogue sont traités en **TTC** ; le module `calculateTaxFromTtc` garantit, en centimes entiers, que HT + TVA = TTC. L'encaissement passe par `process-payment.ts` avec journalisation `audit.ts` (chaîne de hachage). Le périmètre TVA espèces vs électronique est géré dans `sumTaxesToPayFromInvoiceRows`.

[FIGURE D.1 — Interface caisse avec plan de salle]  
[FIGURE D.2 — Détail facture ou récap TVA — données fictives de démo si besoin]

---

## Module E — MLOps (prévision)

### E.1 Fonctionnement

Le modèle seasonal OLS est comparé à une baseline naive J-7 ; la sélection du champion s'appuie sur MAE/WAPE et une validation rolling-origin. L'origine des données est **typée** dans le code (`ForecastDataOrigin`) — à mentionner explicitement dans la légende de figure.

[FIGURE E.1 — Page admin forecast ou panneau export JSON Ops Hub]

---

## Module F — i18n multicanal (invisible mais critique)

### F.1 Texte de réalisation

Toute mutation admin invalide le cache menu côté serveur et client (BroadcastChannel). Sept tests automatisés vérifient que le menu public, QR, serveur, POS et livraison consomment la même logique de locale.

[FIGURE F.1 — Menu public DE et menu QR AR côte à côte — même produit, libellés cohérents]