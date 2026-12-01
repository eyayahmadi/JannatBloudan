# Rapport PFE — sources LaTeX (Yahmadi)

## Fichier principal (à ouvrir dans Overleaf ou TeXstudio)

**`main.tex`** :

```
c:\Users\MSI\Downloads\pfe-main\pfe-main\docs\pfe-version-zero-final\latex\main.tex
```

## Archive pour Overleaf

```
c:\Users\MSI\Downloads\pfe-main\pfe-main\docs\pfe-version-zero-final\latex\rapport-pfe-overleaf.zip
```

1. Aller sur [https://www.overleaf.com](https://www.overleaf.com)
2. **New Project** → **Upload Project**
3. Choisir `rapport-pfe-overleaf.zip`
4. Menu **Recompile** → le PDF se génère en ligne (pas besoin de MiKTeX local)

## PDF compilé (53 pages — MiKTeX, 29 nov. 2026)

## PDF compilé localement

```
c:\Users\MSI\Downloads\pfe-main\pfe-main\docs\pfe-version-zero-final\EXPORT\RAPPORT-PFE-LATEX.pdf
```

ou à côté des sources :

```
c:\Users\MSI\Downloads\pfe-main\pfe-main\docs\pfe-version-zero-final\latex\main.pdf
```

## Recompiler sur Windows (MiKTeX installé)

```powershell
cd c:\Users\MSI\Downloads\pfe-main\pfe-main\docs\pfe-version-zero-final\latex
pdflatex main.tex
bibtex main
pdflatex main.tex
pdflatex main.tex
```

## Dossier du projet

Tout le rapport LaTeX est sous :

**`...\docs\pfe-version-zero-final\latex\`**

- `chapters/` — un fichier `.tex` par chapitre
- `figures/` — y mettre tes captures PNG
- `references.bib` — bibliographie
- `COMPILE.md` — aide détaillée