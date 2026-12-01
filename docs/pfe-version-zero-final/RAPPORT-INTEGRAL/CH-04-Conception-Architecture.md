# Chapitre 4 — Conception et architecture

## 4.1 Architecture logique

Le système suit une architecture **modulaire monolithique** : les canaux utilisateurs (site, QR, portails staff, administration) s'appuient sur des pages Next.js et sur **167 routes API** qui délèguent à la bibliothèque `lib/`. La persistance est assurée par **Supabase/PostgreSQL** ; le temps réel métier KDS utilise un **store singleton** côté client pour limiter les synchronisations redondantes.

Une **architecture distribuée optionnelle** (API Gateway, auth, menu, order, reservation, RabbitMQ) coexiste pour des scénarios de résilience, sans remplacer l'intégralité du monolithe en usage courant documenté.

[FIGURE 4.1 — Composants — `../diagrammes/components-nextjs.mmd`]  
[FIGURE 4.2 — Microservices — `../diagrammes/microservices.mmd` ou corpus ARCHITECTURE-FINAL]

## 4.2 Modélisation des données

Le MCD cœur (catégories, produits, commandes, lignes, tables, factures, paiements) est documenté en Mermaid (`../diagrammes/mcd-erp-core.mmd`). L'évolution réelle du schéma suit une **série de scripts SQL** numérotés dans `scripts/` plutôt qu'un unique fichier générique.

## 4.3 Cas d'utilisation

Le diagramme global agrège onze capacités majeures (`../diagrammes/use-case-global.mmd`). Des vues par acteur (ex. administrateur : `use-case-acteur-admin.mmd`) permettent de découper la soutenance.

## 4.4 Processus TO-BE

Le BPMN commande QR (`bpmn-tobe-commande.mmd`) relie scan, validation, RPC, dispatch station, KDS et caisse. Le BPMN AS-IS est **hypothétique** en attente de confirmation terrain (`bpmn-asis-hypothese.mmd`).

## 4.5 Séquences système

La séquence `sequence-commande-qr-paiement.mmd` matérialise le fil rouge opérationnel recommandé pour une démonstration écrite. Elle inclut explicitement la couche TVA et l'audit.

## 4.6 États

Les statuts d'articles de commande (`state-order-item.mmd`) s'alignent sur les types TypeScript du KDS. La cohérence avec les triggers PostgreSQL (`sync_order_from_items`) constitue un mécanisme **invisible** à valoriser au chapitre réalisation.

## 4.7 Déploiement physique

Vercel pour le front/API Next.js ; Supabase managé ; Docker Compose pour microservices en local. Voir `deployment.mmd`.

## 4.8 Décisions et alternatives écartées

Le document `corpus-version-zero/CHOIX-TECHNIQUES-NON-RETENUS.md` (via final-validation) argumente l'absence de serveur MLflow distant, de TSE simulée, etc. Ces choix renforcent la **crédibilité académique** plutôt que de réduire le périmètre.