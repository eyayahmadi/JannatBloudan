# Chapitre 5 — Réalisation : expérience utilisateur et frontend

## 5.1 Stack et principes

React 19, Tailwind CSS 4, Radix UI pour l'accessibilité, Recharts pour la BI, next-themes pour le clair/sombre. Typographie Outfit et Playfair sur le site public. Analyse détaillée : `../corpus-version-zero/15-ANALYSE-FRONTEND.md`.

## 5.2 Organisation par rôle

Cent huit pages réparties entre espace public, QR table, serveur, stations, caisse, livraison et **quarante-cinq** pages administratives (catalogue, finance, BI, IA, événements). Cette densité justifie une lecture par **processus** au mémoire plutôt qu'une liste exhaustive.

## 5.3 Internationalisation

Quatre locales (FR, EN, DE, AR) avec prise en charge RTL testée en E2E `[D]`. La cohérence entre menu public, QR, serveur et POS est garantie par **invalidation de cache** (`invalidateMenuCache` / BroadcastChannel) — mécanisme transversal invisible pour le client final, mais central pour l'intégrité ERP.

## 5.4 Temps réel KDS

Le hook `useRealtimeOrders` s'appuie sur `useSyncExternalStore` et un snapshot SSR stable pour éviter les erreurs d'hydratation. Tous les consommateurs (KDS, serveur, workflow) partagent le **même store**, ce qui constitue une décision d'architecture performance.

## 5.5 Ergonomie mobile

Historique Git documentant des corrections scroll/touch (`09-HISTORIQUE-MAINTENANCE.md`). Les verrous de scroll (`body-scroll-lock`, hooks dédiés QR/POS) montrent une **maintenance adaptative** post-déploiement.

## 5.6 Figures

Voir `../35-SECTIONS-REALISATION-ACADEMIQUE-MODULES.md` — modules A à F (texte + emplacements captures).