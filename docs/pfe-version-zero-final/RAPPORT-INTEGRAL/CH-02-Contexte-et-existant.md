# Chapitre 2 — Contexte professionnel et étude de l'existant

## 2.1 Présentation de l'organisation

Le restaurant **Jannat Bloudan** propose une cuisine d'inspiration levantine, avec service en salle, activités bar et chicha, livraison et événements. L'établissement est situé en **Allemagne** ; l'application intègre TVA et un module de **préparation** à la conformité caisse (sans TSE intégrée). Les métadonnées du site (`app/layout.tsx`) confirment le positionnement multilingue.

Les effectifs, le chiffre d'affaires et l'historique précis de l'entreprise **ne sont pas dans le dépôt** — cf. questionnaire `../32-CONTRIBUTIONS-MANUELLES-A-CONFIRMER.md`.

## 2.2 Analyse AS-IS (structure)

Sur la base du cadrage projet, l'existant organisationnel est typiquement caractérisé par :

- des commandes transmises oralement ou par messagerie ;
- une consolidation tardive des ventes (tableurs) ;
- une visibilité limitée sur les pics d'affluence et la performance par plat.

Ce schéma est formalisé en BPMN hypothèse (`../diagrammes/bpmn-asis-hypothese.mmd`). **Statut** : à confirmer par l'étudiante — ne pas présenter comme observation mesurée.

## 2.3 Analyse TO-BE

Le TO-BE cible un **flux numérique unique** : saisie ou QR → persistance ERP → production par stations → facturation → agrégation BI. Le BPMN `bpmn-tobe-commande.mmd` en est la synthèse processuelle.

## 2.4 Acteurs et rôles applicatifs

Huit rôles canoniques (`ADMIN`, `SERVER`, `KITCHEN`, `BAR`, `SHISHA`, `CASHIER`, `DELIVERY`, `CLIENT`) plus alias legacy `[C]` `lib/auth/roles.ts`. Chaque rôle dispose d'un **espace de travail** (shell UI) optimisé pour la tâche : plan de salle, KDS, caisse, back-office.

## 2.5 Données historiques

La migration depuis Excel/WhatsApp est **déclarée** par l'étudiante. Techniquement, le dépôt offre des scripts de migration menu massifs (`scripts/6*.sql`, outillage npm `menu:*`) — preuve d'un **effort de structuration catalogue**, distinct des ventes historiques.

## 2.6 Conclusion

Le contexte métier motive la **centralisation** et la **traçabilité**. La preuve d'ingénierie réside dans le dépôt ; la preuve d'impact terrain reste à documenter sans chiffres inventés.