# Rapport de Projet de Fin d'Études — Version Zéro (synthèse intégrale)

**Intitulé provisoire** : Conception et réalisation d'un système d'information intégré et d'une plateforme Business Intelligence pour la transformation numérique du restaurant Jannat Bloudan (Allemagne)

**Auteur** : Yahmadi (informations biographiques à compléter)  
**Spécialité** : Ingénierie informatique — Business Intelligence  
**Établissement** : à compléter  
**Encadrement** : à compléter  
**Version analysée** : commit `85398e9` + modifications locales non commitées (voir métadonnées)

---

## Résumé (abstract)

Ce travail documente un système d'information restaurant **full-stack** couvrant la chaîne opérationnelle (commande multicanale, stations cuisine/bar/chicha, caisse, TVA allemande), la **gestion administrative** (catalogue multilingue, stocks, achats, événements), et une couche décisionnelle **BI–DataOps–MLOps–AgentOps**. L'application principale est développée en **Next.js 16** avec **167 routes API** et **108 interfaces** ; la persistance repose sur **PostgreSQL/Supabase** ; une architecture **microservices** optionnelle (Fastify, RabbitMQ) renforce la résilience. La validation ingénierie combine **76 tests Node**, **80 scénarios Playwright**, audits sécurité et documentation de clôture. Les limites sont assumées : **données live** conditionnées par la disponibilité Supabase, **conformité caisse allemande** sans TSE certifiée, modèles MLOps partiellement entraînés sur **benchmark synthétique**. La contribution BI majeure réside dans l'industrialisation du passage **données ERP → qualité → visualisation → prévision → agents supervisés**.

**Mots-clés** : ERP restaurant, Business Intelligence, DataOps, MLOps, AgentOps, Next.js, PostgreSQL, microservices, transformation numérique.

---

## Table des matières recommandée (mémoire final)

1. Introduction et problématique  
2. Contexte organisationnel et analyse AS-IS / TO-BE  
3. État de l'art et choix technologiques  
4. Exigences fonctionnelles et non fonctionnelles  
5. Architecture du système  
6. Modèle de données et gouvernance  
7. Réalisation : modules opérationnels  
8. Business Intelligence et aide à la décision  
9. Ingénierie des données, MLOps et agents  
10. Sécurité, DevSecOps et conformité  
11. Tests, validation et indicateurs  
12. Déploiement et exploitation  
13. Bilan, limites et perspectives  
14. Conclusion  
Annexes (inventaire FUNC, APIs, captures, SBOM)

---

## Chapitre 1 — Introduction

Le restaurant Jannat Bloudan opère dans un environnement multiculturel et multilingue en Allemagne. Le projet répond à un besoin de **centralisation**, de **traçabilité financière** et de **pilotage par les données**, au-delà d'un simple site vitrine.

Le livrable logiciel constitue un **ERP restaurant** avec portails par rôle (client, serveur, stations, caisse, direction) et une orientation explicite **Business Intelligence** : studio analytique, pipelines DataOps, modèle de prévision des ventes, agents IA encadrés.

**Périmètre du rapport V0** : description technique fidèle au dépôt ; le récit terrain est à enrichir par l'étudiant (voir chapitre contexte).

---

## Chapitre 2 — Contexte (synthèse)

Voir document détaillé : [01-CONTEXTE-METIER-AS-IS-TO-BE.md](./01-CONTEXTE-METIER-AS-IS-TO-BE.md).

Points clés :

- Acteurs : 8 rôles applicatifs
- AS-IS : fragmentation supposée (Excel, WhatsApp) — **à confirmer**
- TO-BE : flux QR → stations → caisse → BI/ML

---

## Chapitre 3 — Architecture (synthèse)

Monolithe Next.js + BFF API + option microservices.  
Détail : [03-ARCHITECTURE-TECHNIQUE.md](./03-ARCHITECTURE-TECHNIQUE.md) et `docs/final-validation/ARCHITECTURE-FINAL.md`.

---

## Chapitre 4 — Réalisation fonctionnelle (synthèse)

**110+** fonctions identifiées (FUNC-*) : [06-INVENTAIRE-FONCTIONNEL.md](./06-INVENTAIRE-FONCTIONNEL.md).

Trois piliers narratifs pour la soutenance :

1. **Parcours commande** (QR ou serveur → KDS → facture)  
2. **Décision** (BI Studio + une décision opérationnelle)  
3. **Gouvernance données & IA** (Ops Hub : qualité, MLOps export, conformité DE)

---

## Chapitre 5 — BI & analytique (synthèse)

Moteur `bi-engine.ts` : KPIs, dimensions, recommandations de graphiques, heatmap, menu engineering.  
Tests : `test:bi` (5).  
Complément IA : routes `/api/ai/analytics`, pages admin dédiées.

Voir [07-BI-DATAOPS-MLOPS-AGENTOPS.md](./07-BI-DATAOPS-MLOPS-AGENTOPS.md).

---

## Chapitre 6 — Qualité et sécurité (synthèse)

Campagne 76/76 tests Node ; DevSecOps ; intégrité financière ; E2E 80.  
Verdict gel : `docs/final-validation/PRODUCTION-READINESS.md`.  
Détail : [08-SECURITE-DEVOPS-QUALITE.md](./08-SECURITE-DEVOPS-QUALITE.md).

---

## Chapitre 7 — Limites et perspectives

| Limite | Perspective |
|--------|-------------|
| Supabase hors ligne | Reconnecter ref, audit RLS, rapports prod |
| MLOps sur synthétique | Réentraînement sur historique réel |
| Pas de TSE | Intégration Fiskaly ou équivalent |
| Taille codebase | Maintenabilité : modules, couverture, ESLint |
| Microservices | Adoption progressive si charge justifie |

---

## Chapitre 8 — Conclusion

Le projet démontre une **compétence d'ingénieur BI** au sens large : maîtrise de la chaîne données–décision, pas seulement de la visualisation. La richesse fonctionnelle (ERP complet) est un atout **si** la soutenance reste centrée sur la **problématique données et décision**. La documentation V0 et le dossier `final-validation` fournissent une base reproductible pour le mémoire et le jury.

---

## Bibliographie technique (sélection du dépôt)

- Next.js App Router — version 16.4.6  
- Supabase — Auth, RLS, Realtime  
- OWASP ASVS (principes appliqués DevSecOps)  
- KassenSichV / DSFinV-K — documentation externe Allemagne  
- CycloneDX SBOM 1.5  

---

## Annexes V0 (ce dépôt)

Tous les fichiers du répertoire `docs/pfe-rapport-academique-v0/`.