# Chapitre 5 : Réalisation — Guide d'Intégration Overleaf / LaTeX

Ce dossier livre l'intégralité du **Chapitre 5 : Réalisation** pour le rapport de PFE ingénieur ESPRIT (spécialité Business Intelligence) du projet **Jannat Bloudan End-to-End**.

## Contenu du dossier (`docs/chapitre5-realisation/`)

- **`chapitre5.tex`** — Chapitre complet de `\chapter{Réalisation}` jusqu'à la conclusion (sections `5.1` à `5.23`), prêt à inclure dans ton `main.tex` via `\input{chapitre5}`.
- **`main_chapitre5_standalone.tex`** — Fichier autonome permettant de compiler le chapitre 5 seul sur Overleaf en un clic.
- **`figures/`** — **38 diagrammes UML / Architecture / Pipelines** (`ch5_01` à `ch5_38`, en PNG 2x et SVG vectoriel) + **4 captures d'écran propres déjà disponibles** (`ch5_cap_accueil.png`, `ch5_cap_login.png`, `ch5_cap_account.png`, `ch5_cap_acces_refuse.png`).
- **`sources_diagrammes/`** — **38 fichiers sources éditables PlantUML (`.puml`)** correspondant aux 38 diagrammes.
- **`inventaire_captures.md`** — Tableau exhaustif de toutes les captures prévues, avec route réelle, rôle, scénario exact, éléments visibles et statut.
- **`inventaire_figures.md`** — Catalogue complet des 38 figures techniques générées.
- **`verification_technique.md`** — Dossier technique séparé retraçant toutes les preuves du code source, des migrations SQL et des configurations (ne pas inclure dans le rapport académique).
- **`chapitre5_apercu.pdf`** — Aperçu PDF A4 complet du chapitre compilé mot pour mot depuis `chapitre5.tex`.

---

## Packages et macros à vérifier dans ton préambule Overleaf

Ne modifie pas ton template principal ; vérifie simplement que ces packages sont chargés :

```latex
\usepackage{graphicx}
\usepackage{float}
\usepackage{booktabs}
\usepackage{tabularx}
\usepackage{array}
\usepackage{xcolor}
\usepackage{tcolorbox}
\usepackage{amsmath,amssymb}
```

Ajoute les deux macros suivantes juste avant `\begin{document}` (elles garantissent une compilation **sans erreur** même tant que certaines captures n'ont pas encore été déposées dans `figures/`, puis remplacent automatiquement chaque encadré dès que le fichier PNG correspondant est ajouté) :

```latex
\definecolor{espritCrimson}{HTML}{9B1C26}
\definecolor{espritSlate}{HTML}{1E293B}
\definecolor{espritSoftBg}{HTML}{F8FAFC}
\definecolor{espritBorder}{HTML}{CBD5E1}

\newcommand{\chCinqDiagramme}[4][0.98\textwidth]{%
  \begin{figure}[H]
    \centering
    \includegraphics[width=#1]{figures/#2}
    \caption{#3}
    \label{#4}
  \end{figure}
}

% #1=largeur opt, #2=fichier PNG, #3=légende, #4=route, #5=rôle, #6=scénario & éléments, #7=label
\newcommand{\chCinqCapture}[7][0.92\textwidth]{%
  \begin{figure}[H]
    \centering
    \IfFileExists{figures/#2}{%
      \fboxsep=1.5pt\fboxrule=0.6pt%
      \textcolor{espritBorder}{\fbox{\includegraphics[width=#1]{figures/#2}}}%
    }{%
      \begin{tcolorbox}[
        width=0.95\textwidth,
        colback=espritSoftBg,
        colframe=espritCrimson,
        arc=3pt,
        boxrule=0.9pt,
        left=10pt, right=10pt, top=10pt, bottom=10pt
      ]
        {\small\bfseries\textcolor{espritCrimson}{CAPTURE À INSÉRER : \texttt{figures/#2}}}\\[4pt]
        {\footnotesize\textbf{Route :} \texttt{#4} \quad|\quad \textbf{Rôle :} \texttt{#5}}\\[3pt]
        {\footnotesize\textcolor{espritSlate}{#6}}
      \end{tcolorbox}%
    }%
    \caption{#3}
    \label{#7}
  \end{figure}
}
```

Ensuite, copie le contenu de `figures/` dans le dossier `figures/` de ton projet Overleaf et insère `\input{chapitre5}` à l'emplacement du chapitre 5.
