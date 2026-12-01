# Intégration Rapide dans ton Projet LaTeX (Overleaf / TeX Live / MiKTeX)

## Contenu de ce dossier (`docs/pfe-realisation-latex/`)

1. **`chapitre_realisation.tex`** — Le chapitre complet *Conception détaillée et réalisation* (prêt à inclure via `\input{chapitre_realisation}`).
2. **`PREAMBULE-A-VERIFIER.tex`** — Les macros `\diagrammeUnifie` et `\captureOuPlaceholder` + les couleurs ESPRIT harmonisées avec les diagrammes.
3. **`figures/`** — Contient **23 diagrammes UML/Architecture unifiés** (`.png` 2x + `.svg`) et **6 captures réelles** déjà prêtes (`cap-01` à `cap-06`).
4. **`LISTE-CAPTURES-A-PRENDRE.md`** — La checklist exacte des 12 captures restantes à déposer dans `figures/`.

## Étapes d'intégration (2 minutes)

1. Copie `chapitre_realisation.tex` et le dossier `figures/` à la racine de ton projet LaTeX (ou fusionne le contenu de `figures/` dans ton dossier `figures/` existant).
2. Copie le bloc de couleurs et les deux macros de `PREAMBULE-A-VERIFIER.tex` dans le préambule de ton `main.tex` (vérifie simplement que `graphicx`, `float`, `booktabs`, `tabularx`, `xcolor`, `tcolorbox`, `amsmath` sont chargés).
3. Ajoute `\input{chapitre_realisation}` à l'endroit du chapitre Réalisation dans ton `main.tex` et compile :
   - Tous les diagrammes et les 6 premières captures s'affichent immédiatement.
   - Les 12 captures manquantes affichent un encadré bordeaux propre avec le nom de fichier attendu.
   - Au fur et à mesure que tu ajoutes tes PNG dans `figures/`, **ils remplacent automatiquement les encadrés à la recompilation**.
