# Rapport intégral de Projet de Fin d'Études

**Titre** : Conception et réalisation d'une plateforme ERP et Business Intelligence pour la transformation numérique du restaurant Jannat Bloudan (Allemagne)

**Auteur** : Yahmadi — spécialité Business Intelligence  
**Version** : Zéro finale documentaire — 29 novembre 2026  
**Commit de référence** : `85398e9a83da02f40367976da879c45b97550e92` (+ working tree documenté)  
**Politique** : analyse lecture seule ; aucune affirmation d'exécution de test dans cette rédaction sauf preuve `[D]` citée.

## Résumé

Ce rapport décrit un système d'information restaurant intégré : commande multicanale, stations de production, caisse avec règles TVA, catalogue quadrilingue, événements et livraison, augmenté d'une chaîne décisionnelle **DataOps — BI — MLOps — agents encadrés**. L'implémentation principale repose sur **Next.js 16** (108 pages, 167 routes API), **PostgreSQL via Supabase**, et une option **microservices** Fastify. La contribution au sens de la spécialité BI est la gouvernance et l'exploitation des données opérationnelles pour la décision, avec validations automatisées documentées (76 tests Node, 80 E2E selon campagne locale `[D]`).

**Mots-clés** : ERP restauration, Business Intelligence, DataOps, MLOps, AgentOps, transformation numérique, Next.js, PostgreSQL.

## Mode d'emploi de ce rapport intégral

Les chapitres `CH-01` à `CH-15` constituent le **corps rédigé**. Les annexes techniques sont dans les dossiers parallèles (`02-INVENTAIRE-FONCTIONNEL`, `04-API-FICHES`, `diagrammes`). Les corpus antérieurs sont conservés sous `corpus-version-zero/` et `corpus-rapport-academique-v0/`.