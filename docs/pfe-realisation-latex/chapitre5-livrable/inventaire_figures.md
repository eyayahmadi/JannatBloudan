# Inventaire des figures — Chapitre 5

Préfixe recommandé Overleaf : `ch5_` (les macros testent d'abord `figures/ch5_*`, puis les noms historiques).

## Diagrammes intégrés (disponibles)

| Identifiant LaTeX | Fichier actuel | Fichier cible `ch5_` | Section | Statut |
|-------------------|----------------|----------------------|---------|--------|
| fig:ch5-uc-global | diag-00-uc-global.png | ch5_diag_00_uc_global.png | 5.1 | Disponible |
| fig:uc-client | diag-01-uc-client.png | ch5_diag_01_uc_client.png | 5.2 | Disponible |
| fig:class-client | diag-01-class-client.png | ch5_diag_01_class_client.png | 5.2 | Disponible |
| fig:act-client | diag-01-act-client.png | ch5_diag_01_act_client.png | 5.2/5.3 | Disponible |
| fig:uc-serveur | diag-02-uc-serveur.png | ch5_diag_02_uc_serveur.png | 5.4 | Disponible |
| fig:class-serveur | diag-02-class-serveur.png | ch5_diag_02_class_serveur.png | 5.4 | Disponible |
| fig:act-serveur | diag-02-act-serveur.png | ch5_diag_02_act_serveur.png | 5.4 | Disponible |
| fig:uc-kds | diag-03-uc-kds.png | ch5_diag_03_uc_kds.png | 5.5 | Disponible |
| fig:class-kds | diag-03-class-kds.png | ch5_diag_03_class_kds.png | 5.5 | Disponible |
| fig:act-kds | diag-03-act-kds.png | ch5_diag_03_act_kds.png | 5.5 | Disponible |
| fig:uc-caisse | diag-04-uc-caisse.png | ch5_diag_04_uc_caisse.png | 5.6 | Disponible |
| fig:class-caisse | diag-04-class-caisse.png | ch5_diag_04_class_caisse.png | 5.6 | Disponible |
| fig:act-caisse | diag-04-act-caisse.png | ch5_diag_04_act_caisse.png | 5.6 | Disponible |
| fig:uc-livraison | diag-05-uc-livraison.png | ch5_diag_05_uc_livraison.png | 5.8 | Disponible |
| fig:class-livraison | diag-05-class-livraison.png | ch5_diag_05_class_livraison.png | 5.8 | Disponible |
| fig:act-livraison | diag-05-act-livraison.png | ch5_diag_05_act_livraison.png | 5.8 | Disponible |
| fig:uc-admin-ops | diag-06-uc-admin-ops.png | ch5_diag_06_uc_admin.png | 5.10–5.12 | Disponible |
| fig:class-admin-ops | diag-06-class-admin-ops.png | ch5_diag_06_class_admin.png | 5.10–5.12 | Disponible |
| fig:act-admin-ops / act-ocr | diag-06-act-admin-ops.png | ch5_diag_06_act_ocr.png | 5.12 | Disponible |
| fig:uc-admin-bi | diag-07-uc-admin-bi-ia.png | ch5_diag_07_uc_bi.png | 5.13–5.19 | Disponible |
| fig:class-admin-bi | diag-07-class-admin-bi-ia.png | ch5_diag_07_class_bi.png | 5.13 | Disponible |
| fig:act-admin-bi | diag-07-act-admin-bi-ia.png | ch5_diag_07_act_bi.png | 5.13 | Disponible |
| fig:arch-microservices | diag-08-microservices.png | ch5_diag_08_microservices.png | 5.20 | Disponible |
| fig:devops-hebergement | diag-09-devops-hebergement.png | ch5_diag_09_devops.png | 5.22 | Disponible |
| fig:vue-deploiement | diag-10-vue-deploiement.png | ch5_diag_10_deploy.png | 5.23 | Disponible |

## Séquences UML (sources PlantUML — export manuel)

| Sujet | Source dépôt | PNG chapitre 5 | Statut |
|-------|----------------|----------------|--------|
| Commande QR → KDS | `docs/pfe-technical-knowledge-final/diagrammes/uml/UML-DSO-02-commande-qr-kds-ticket.puml` | `ch5_seq_commande_qr.png` | À exporter |
| Encaissement | `UML-DSO-03-*` (si présent) | `ch5_seq_encaissement.png` | À vérifier |
| Pipeline ML | `docs/pfe-technical-knowledge-final/diagrammes/ml/*` | `ch5_ml_pipeline.png` | À exporter |

Voir `sources_diagrammes/README.md`.