# Chapitre 5 — Réalisation (pack Overleaf)

**Nom officiel :** Jannat Bloudan End-to-End

## Contenu du pack

- `chapitre5.tex` — point d'entrée : `\input{chapitre5-macros}` + `\input{chapitre5-corps}`
- `chapitre5-corps.tex` — `\chapter{Réalisation}` et sections **5.1–5.23**
- `sections-51-58.tex`, `sections-59-510.tex`, `sections-511-523.tex`
- `figures/` — diagrammes `diag-*.png` (+ captures existantes `cap-01`…`cap-06`)
- `inventaire_*.md`, `verification_technique.md`
- `chapitre5_apercu.pdf` — aperçu compilé (~16 pages ; enrichir texte/captures sur Overleaf)

## Intégration

Dans `main.tex` :

```latex
\input{chapitre5}
```

Assurez-vous que le dossier `figures/` du pack est fusionné avec votre dossier Overleaf `figures/`.

Packages supplémentaires éventuels : `graphicx`, `float`, `booktabs`, `tabularx`, `array`, `amsmath`, `hyperref`.

## Captures manquantes

Les macros affichent des encadrés **CAPTURE À INSÉRER** tant que le fichier n'existe pas. Déposez les PNG (préfixe `ch5_` optionnel) et recompilez. Détail : `inventaire_captures.md`.

## Prolongement

Pour atteindre la profondeur du fichier historique `chapitre_realisation.tex` (trame A–H complète par module, séquences UML supplémentaires), réutiliser les paragraphes de ce fichier dans les sections homologues et exporter les `.puml` listés dans `sources_diagrammes/README.md`.