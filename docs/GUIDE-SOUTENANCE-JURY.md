# Guide de Soutenance & Préparation Jury — Jannat Bloudan (PFE)

Ce guide structure la soutenance pour démontrer la **maîtrise technique**, la **valeur métier réelle** et la **rigueur d'ingénierie** du projet.

---

## 1. Structure recommandée de la présentation (15–20 min)

| Séquence | Durée | Message clé à faire passer |
| :--- | :--- | :--- |
| **1. Contexte & Problématique** | 2 min | Un restaurant réel (*Jannat Bloudan*, Erfurt) jongle entre salle, QR, cuisine/bar/chicha, caisse, livraisons (Lieferando/Wolt/Uber Eats), stocks et événements avec des outils fragmentés. |
| **2. Solution & Architecture** | 3 min | Plateforme unifiée **Next.js 16 + Supabase** couplée à une migration **Strangler Fig** vers des **microservices Fastify + API Gateway + RabbitMQ** (Docker Compose). |
| **3. Sécurité & Qualité** | 2 min | 8 rôles RBAC vérifiés côté client ET côté serveur (`auth.getUser()`), zéro suppression physique sur la finance, journal `audit_logs`, en-têtes HTTP défensifs, tests automatisés (`npm run test:all` + Playwright). |
| **4. Démonstration Live (3 couches)** | 8–10 min | Parcours fluide sans aucun accroc (voir §2 ci-dessous). |
| **5. Bilan, Limites & Perspectives** | 2 min | Honnêteté d'ingénieur : ce qui est 100 % en production vs ce qui est en POC/perspectives (IA avancée, fin de migration microservices). |

---

## 2. Scénario de démo en 3 couches (Zéro effet « façade »)

### Couche 1 — Le cœur métier 100 % Live (6 min)
> *Prérequis : 4 onglets ouverts avec des comptes seedés (`npm run seed:test-accounts`) : Client/QR, Serveur, Cuisine/Bar, Caisse/Admin.*

1. **Client QR** (`/table/1/menu`) : changer la langue en **Arabe** pour montrer le **RTL natif**, revenir en FR, passer une commande contenant un plat cuisine + une boisson bar.
2. **Stations KDS** (`/kitchen/orders` et `/bar/orders`) : montrer que **chaque station ne reçoit que ses propres articles** (isolation métier), passer un article en préparation puis « Prêt ».
3. **Serveur** (`/server/tables`) : montrer le plan de salle temps réel, transférer ou fusionner une table, demander l'addition.
4. **Caisse intelligente** (`/caisse`) : recevoir l'alerte addition, réaliser un **paiement fractionné (*split bill*)** ou enregistrer une **entrée externe Lieferando**, montrer le calcul TVA.
5. **Admin ERP** (`/admin` → `/admin/audit-log`) : montrer la trace **immuable** de toutes ces actions dans `audit_logs` et la mise à jour des rapports.

### Couche 2 — Architecture Microservices réelle (2 min)
1. Montrer `docker compose ps` (RabbitMQ + Gateway `:8080` + Auth/Menu/Order/Reservation).
2. Exécuter `npm run microservices:smoke` ou ouvrir Swagger (`http://localhost:8080/docs`) et montrer la validation synchrone `Order → Menu` + la publication d'événement dans l'interface RabbitMQ (`:15672`).

### Couche 3 — Intelligence Artificielle & Valeur ajoutée (1–2 min)
* Montrer le **Copilot Admin** (`/admin/copilot`) ou les **rapports agrégés** (`/admin/reports`).
* Présenter les modules *forecast / anomalies / vision / pricing* honnêtement comme des **POC intégrés prêts à être nourris par un historique multi-mois**.

---

## 3. Les 10 questions pièges du jury (et réponses solides)

### Q1. Pourquoi avoir à la fois des API Next.js et des microservices Fastify ?
> **Réponse** : Nous avons appliqué le pattern **Strangler Fig** (migration progressive sans rupture). Le monolithe modulaire Next.js permet d'itérer très vite sur la caisse et l'ERP complexe, tandis que les domaines à forte charge ou à forte réutilisabilité (**Auth, Menu canonique, Commandes QR, Réservations**) sont déjà extraits derrière un **API Gateway Fastify** avec **RabbitMQ**. Un simple feature flag (`USE_API_GATEWAY=1`) permet de basculer sans risque.

### Q2. Comment empêchez-vous un client ou un serveur d'accéder aux API d'administration ?
> **Réponse** : Défense en profondeur sur 3 niveaux :
> 1. **UI** : `RequireAuth` et layouts dédiés redirigent vers `/login` ou `/403`.
> 2. **Serveur API** : chaque route sensible (`/api/admin/*`, `/api/caisse/*`, `/api/expenses/*`, `/api/stock/*`, `/api/settings`, etc.) appelle `requireAdmin()` ou `requireRoles([...])` qui valide cryptographiquement le JWT auprès de Supabase Auth via `supabase.auth.getUser()` (pas de confiance aveugle au cookie).
> 3. **Non-régression** : notre suite `npm run test:security` bloque toute régression en scannant automatiquement 100 % des routes sensibles, et nos tests Playwright (`e2e/api-security.spec.ts`) vérifient les statuts `401`.

### Q3. Comment garantissez-vous la fiabilité financière (fraude interne, annulations, TVA) ?
> **Réponse** : Aucune suppression physique (`DELETE`) n'est autorisée sur les factures ou mouvements de caisse : tout passe par des statuts (`cancelled`, `refunded`) avec motif obligatoire et journalisation dans `audit_logs`. Les calculs TTC/HT/TVA sont isolés et couverts par des tests unitaires en centimes (`npm run test:tax`) pour éviter les erreurs d'arrondi flottant.

### Q4. Que se passe-t-il si deux personnes commandent ou paient en même temps ?
> **Réponse** : Les sessions de table (`table_sessions`) et les factures sont gérées en base transactionnelle PostgreSQL (Supabase), avec suivi du reste à payer (`test:invoice-remaining`) et support du paiement fractionné (*split bill*). Le temps réel (Supabase Realtime + rafraîchissement caisse) synchronise instantanément serveur, stations KDS et caisse.

### Q5. Pourquoi utiliser Supabase plutôt qu'un backend Spring Boot classique ?
> **Réponse** : Supabase fournit nativement **PostgreSQL**, **Auth JWT**, **Row Level Security (RLS)**, **Storage** et **Realtime WebSockets**, ce qui a permis de concentrer notre temps PFE sur la complexité métier réelle (KDS multi-stations, caisse multi-plateformes, fusion de tables, i18n RTL) tout en conservant du pur SQL portable (PostgreSQL) pour nos microservices Fastify.

### Q6. Vos modules IA utilisent-ils de vrais modèles entraînés ou des API / règles ?
> **Réponse** : Soyons transparents : le **Copilot / Chatbot** s'appuie sur un LLM connecté au contexte métier, les **rapports et supplier intelligence** agrègent les vraies données PostgreSQL, et les modules *forecast / anomalies / pricing / vision* sont construits comme des briques modulaires (POC) prêtes à consommer un historique réel de plusieurs mois d'exploitation.

### Q7. Pourquoi ne pas avoir tout mis dans un seul microservice ?
> **Réponse** : Chaque service extrait correspond à un **Bounded Context DDD** clair (`docs/AUDIT-PHASE1.md` et `docs/database-ownership.md`) : *Identity*, *Catalog/Menu*, *Orders*, *Reservations*. L'extraction permet de scaler indépendamment le catalogue (très lu) et les commandes (en pic le vendredi/samedi soir) tout en découplant les notifications via **RabbitMQ**.

### Q8. Comment avez-vous géré l'internationalisation avec l'arabe (RTL) ?
> **Réponse** : Nous avons un système i18n complet en 4 langues (`fr`, `de`, `en`, `ar`) avec bascule dynamique de `html[lang]` et `html[dir="rtl"]`, un script d'audit automatique des clés (`npm run i18n:audit`), ainsi qu'une couche optionnelle de traduction automatique (DeepL / Google Translate) mise en cache en base SQL (`16-translation-cache.sql`) pour maîtriser les coûts.

### Q9. Comment avez-vous testé l'application ?
> **Réponse** : Sur 4 niveaux :
> * **Statique** : TypeScript strict (`tsc --noEmit`, `ignoreBuildErrors: false`).
> * **Unitaire & Sécurité** : `npm run test:all` (TVA, reste facture, tickets KDS, RBAC et couverture des gardes serveur).
> * **Intégration Microservices** : `npm run microservices:smoke` et `npm run microservices:test:integration`.
> * **End-to-End** : suite **Playwright** (`e2e/`) couvrant les routes publiques, redirections staff, sécurité API `401`, responsive mobile et en-têtes HTTP.

### Q10. Quelles sont les prochaines étapes si le restaurant passe en production demain ?
> **Réponse** :
> 1. Finaliser la migration des derniers domaines (caisse & KDS) derrière l'API Gateway avec déploiement Docker sur VPS + monitoring Prometheus/Grafana.
> 2. Connecter une imprimante thermique ESC/POS matérielle et un terminal TPE certifié TSE (obligatoire en Allemagne — *KassenSichV*).
> 3. Entraîner les modèles de prévision de la demande sur 6 mois d'historique réel de ventes.

---

## 4. Checklist veille de soutenance (5 min)

- [ ] `npm run typecheck` → **0 erreur**
- [ ] `npm run test:all` → **100 % vert**
- [ ] `npm run verify:deploy` → **build prod OK**
- [ ] `NEXT_PUBLIC_SHOW_PORTAL_DEMO=0` vérifié pour la démo live (zéro donnée fictive)
- [ ] Comptes de test prêts (`ADMIN`, `SERVER`, `KITCHEN`, `BAR`, `CASHIER`, `CLIENT`)
- [ ] Captures d'écran / vidéo de secours prêtes en cas de coupure Wi-Fi en salle de soutenance
