# Guide LaTeX — rapports PFE type ESPRIT / ingénierie

## Pourquoi ton PDF faisait ~12 pages

Le fichier `RAPPORT-INTEGRAL-COMPLET.pdf` ne fusionne que les **chapitres courts** V0 (environ 25\,000 caractères). Les exemples que tu as fournis font **35 à 135 pages** car ils incluent :

- pages de garde, dédicaces, remerciements ;
- **état de l'art long** (chapitre 2 entier) ;
- besoins détaillés + diagrammes UML en figures ;
- **réalisation** avec captures et sous-sections par module ;
- conclusion + annexes + bibliographie.

## Structure observée (extraits de tes PDF)

| Rapport | Pages | Structure notable |
|---------|------:|-------------------|
| `Rapport_PFE_Ahmed_Habib_Mezni.pdf` | 135 | LaTeX, Kanban, état de l'art dense, listes figures/tableaux/acronymes |
| `ExempleRapportAzizBenIsmail.pdf` | 35 | Chapitres intro + besoins + architecture + SCRUM |
| `example rapportstagepfe.pdf` | 80 | Variante plus longue même projet |
| Rapports Kanban (K8s, DevSecOps, etc.) | variable | Même logique : cadre → état art → besoins → conception → réalisation |

## Projet LaTeX fourni

```
latex/
  main.tex              % document maître
  preambule.tex         % packages français, mise en page
  chapters/             % un fichier par grand chapitre
  figures/              % y déposer PNG exportés des .mmd et captures
  COMPILE.md
```

## Compilation

**Overleaf (recommandé si pas de MiKTeX)** : importer le dossier `latex/` comme projet ZIP.

**Local Windows** :

```powershell
cd docs\pfe-version-zero-final\latex
pdflatex main.tex
pdflatex main.tex   # table des matières
biber main          % si bibliographie
pdflatex main.tex
```

## Objectif volume

Avec les chapitres fournis + **tes** paragraphes terrain (ch.1) + **captures** (ch.6--7) + annexes API/inventaire (extraits), viser **60--90 pages** comme les bons PFE BI.