# Rapport académique PFE — Version Zéro (V0)

**Projet** : Système d'information intégré — restaurant Jannat Bloudan (Erfurt, Allemagne)  
**Spécialité** : Ingénierie informatique — Business Intelligence  
**Langue** : français  
**Mode d'analyse** : lecture seule du dépôt (aucune modification du code applicatif)

## Index des livrables V0

| Fichier | Contenu |
|---------|---------|
| [00-METADONNEES-ANALYSE.md](./00-METADONNEES-ANALYSE.md) | Version analysée, méthode, périmètre, écarts doc ↔ code |
| [01-CONTEXTE-METIER-AS-IS-TO-BE.md](./01-CONTEXTE-METIER-AS-IS-TO-BE.md) | Organisation, processus, transformation numérique, questions étudiant |
| [02-PROBLEMATIQUE-ET-OBJECTIFS.md](./02-PROBLEMATIQUE-ET-OBJECTIFS.md) | Problème, titres proposés, objectifs reliés au code |
| [03-ARCHITECTURE-TECHNIQUE.md](./03-ARCHITECTURE-TECHNIQUE.md) | Architecture globale, microservices, flux, intégrations |
| [04-STACK-DEPENDANCES-REPO.md](./04-STACK-DEPENDANCES-REPO.md) | Stack, dépendances, structure du dépôt |
| [05-MODELE-DONNEES-ET-SOURCES.md](./05-MODELE-DONNEES-ET-SOURCES.md) | Schéma ERP, migrations, persistance, RLS |
| [06-INVENTAIRE-FONCTIONNEL.md](./06-INVENTAIRE-FONCTIONNEL.md) | Inventaire exhaustif (identifiants FUNC-*) |
| [06b-INVENTAIRE-API-ET-PAGES.md](./06b-INVENTAIRE-API-ET-PAGES.md) | 167 routes API, 108 pages, microservices |
| [07-BI-DATAOPS-MLOPS-AGENTOPS.md](./07-BI-DATAOPS-MLOPS-AGENTOPS.md) | BI Studio, pipelines, modèles, agents, Ops Hub |
| [08-SECURITE-DEVOPS-QUALITE.md](./08-SECURITE-DEVOPS-QUALITE.md) | DevSecOps, CI/CD, tests, limites de validation |
| [09-SYNTHESE-RAPPORT-INTEGRAL-V0.md](./09-SYNTHESE-RAPPORT-INTEGRAL-V0.md) | **Document de synthèse** pour fusion / réécriture mémoire |
| [10-AUDIT-COMPLETUDE-PHASE-E.md](./10-AUDIT-COMPLETUDE-PHASE-E.md) | Seconde passe — omissions résiduelles, TODO étudiant |
| [diagrammes](./diagrammes/architecture-globale.mmd) | Source Mermaid (reprise de l'architecture validée) |

## Lignes directrices pour la suite (collaboration)

1. Croiser cette V0 avec un second rapport indépendant ; conserver les **preuves vérifiables** (chemins, commandes, tests).
2. Compléter le chapitre **contexte métier** avec témoignages, dates et chiffres **fournis par Yahmadi** uniquement.
3. Ne pas présenter `docs/DATABASE_SCHEMA.sql` comme schéma unique de prod sans confrontation avec `scripts/01-create-database-schema.sql` et l'état Supabase réel.

## Références internes existantes (non remplacées)

Les livrables `docs/final-validation/*` restent la **campane de gel technique** ; ce dossier V0 est le **canon académique narratif** destiné au mémoire.