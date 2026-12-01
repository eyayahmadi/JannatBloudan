# Figure 1.3 — Lecture du diagramme de cas d'utilisation global

## Fichier source

`use-case-global-fig-1.3.puml` (PlantUML — même logique que l’exemple « Plateforme de Dons »).

## Comparaison avec le diagramme que tu as montré

| Exemple Dons | Jannat Bloudan |
|--------------|----------------|
| Acteurs : Utilisateur → Admin Org → Super Admin | **Visiteur**, **Client**, **Personnel opérationnel** → Serveur, Station, Caissier, Livreur ; **ADMIN** séparé ; **Stripe / OpenAI / Traduction** à droite |
| Blocs : Comptes, Navigation, 2FA, Orga, Projets, Abonnements… | Blocs **A–J** : Comptes, Menu, Commandes, KDS, Caisse, Livraison, Événements, Admin, BI, IA |
| Stripe pour abonnements | **Stripe** en `<<extend>>` sur encaissement / billetterie |
| include / extend dans la légende | **include** = validation commande, TVA à l’encaissement ; **extend** = Stripe, fractionnement, OCR sur import fichier |

## Acteurs (vérité code)

Canoniques : `ADMIN`, `SERVER`, `KITCHEN`, `BAR`, `SHISHA`, `CASHIER`, `DELIVERY`, `CLIENT` — voir `lib/auth/roles.ts`.

- Pas de **MANAGER** ni **Super Admin** séparé : tout le back-office sensible = **ADMIN**.
- **Station** regroupe trois rôles KDS (cuisine, bar, chicha).

## Rendu image (pour le PDF)

1. [https://www.plantuml.com/plantuml](https://www.plantuml.com/plantuml) — coller le `.puml`
2. Extension PlantUML dans VS Code / Cursor
3. Ou Overleaf avec package `plantuml`

**Forme (comme Plateforme de Dons)** : `left to right` ; **visiteur/client à gauche** ; **13 packages** colorés au centre ; **staff, admin et services externes à droite** ; généralisation **Personnel opérationnel**.

**Version colorée** : modules A–J pastel ; cas **include** jaunes (`<<transverse>>`) ; flèches **include** bleues, **extend** violettes.

## Export une page (A4 paysage — rapport)

Le `.puml` inclut `scale max 1500 width`, polices 8–9 pt et espacements compacts.

1. Prévisualiser dans Cursor / PlantUML.
2. Exporter **SVG** (vectoriel, net au zoom) ou PNG **dpi 150**.
3. LaTeX : figure pleine page paysage :

```latex
\begin{landscape}
\begin{figure}[p]
  \centering
  \includegraphics[width=\textwidth,height=0.92\textheight,keepaspectratio]{figures/use-case-global-fig-1.3}
  \caption{Diagramme de cas d'utilisation global}
  \label{fig:uc-global}
\end{figure}
\end{landscape}
```

Si encore trop large : baisser dans le `.puml` à `scale max 1400 width` ou `scale 0.75`.

## Analyse pour le chapitre Conception (rapport)

Voir **`ANALYSE-FIGURE-1.3-DIAGRAMME-CAS-UTILISATION-GLOBAL.md`** — texte type jury après la figure (acteurs, 52 cas, include/extend, limites).