# Sources modifiables (PlantUML / exports)

Les figures intégrées au chapitre proviennent de `docs/pfe-realisation-latex/figures/diag-*.png`.

## Regénération locale

```bash
cd docs/pfe-technical-knowledge-final/diagrammes/uml
java -jar plantuml.jar -tpng export/*.puml
```

## Fichiers de référence (dépôt)

| Thème | Chemin |
|-------|--------|
| Cas d'utilisation global | `diagrammes/uml/use-case-global-fig-1.3.puml` |
| Commande QR / KDS | `diagrammes/uml/UML-DSO-02-commande-qr-kds-ticket.puml` |
| Pack réalisation (PNG) | `docs/pfe-realisation-latex/figures/` |
| Architecture microservices | Généré pour `diag-08-microservices.png` |

Copier les PNG exportés vers `figures/` du projet Overleaf avec préfixe `ch5_` si souhaité.