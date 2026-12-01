# Compilation du rapport LaTeX

## Prérequis

- **MiKTeX** ou **TeX Live** (Windows : [https://miktex.org/download](https://miktex.org/download))
- Ou **Overleaf** : créer un projet ZIP à partir du dossier `latex/`

Vérification :

```powershell
where pdflatex
```

Si vide, installer MiKTeX puis rouvrir le terminal.

## Commandes

```powershell
cd c:\Users\MSI\Downloads\pfe-main\pfe-main\docs\pfe-version-zero-final\latex
pdflatex -interaction=nonstopmode main.tex
pdflatex -interaction=nonstopmode main.tex
```

La double passe met à jour la table des matières.

## Figures

1. Exporter les `.mmd` en PNG (Mermaid Live, ou `npx @mermaid-js/mermaid-cli`).
2. Placer dans `figures/`.
3. Remplacer les `\fbox{... placeholder ...}` par :

```latex
\includegraphics[width=0.9\textwidth]{figures/components-nextjs.png}
```

## Allonger le rapport (comme les PDF exemples)

| Action | Pages gagnées (estim.) |
|--------|------------------------|
| 15--25 captures UI | +20--30 |
| Étendre état de l'art + biblio | +15--25 |
| Annexes extra API (longtable) | +10--20 |
| Kanban / planning (si preuves réelles) | +5--10 |

## Différence avec `RAPPORT-INTEGRAL-COMPLET.pdf`

Le PDF Markdown fusionné (~12 pages) ne contient que le texte court des chapitres MD. **Ce projet LaTeX** reprend la structure ESPRIT et le contenu développé ; le volume final dépend de tes figures et paragraphes terrain.