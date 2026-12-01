# Export PDF — documentation PFE V0

## Fichiers générés

| Fichier | Contenu |
|---------|---------|
| `RAPPORT-INTEGRAL-COMPLET.md` | Fusion des chapitres CH-00 à CH-15 |
| `RAPPORT-INTEGRAL-COMPLET.pdf` | **Rapport intégral** (corps du mémoire V0) |

## Régénérer le PDF

```powershell
cd docs\pfe-version-zero-final
node tools\merge-rapport-integral.mjs
cd EXPORT
npx --yes md-to-pdf RAPPORT-INTEGRAL-COMPLET.md
```

## Limites

- Les **167 fiches API** et **234 entrées inventaire** restent en Markdown (volume trop important pour un PDF unique lisible). Ouvrir `04-API-FICHES/` et `02-INVENTAIRE-FONCTIONNEL/` dans l’IDE ou convertir par lots si besoin.
- Les diagrammes Mermaid ne sont pas rendus dans le PDF automatique — exporter les `.mmd` en PNG séparément pour le mémoire.
- Mise en page basique (md-to-pdf / Chromium) : ajuster pour l’impression académique (marges, numérotation) dans Word/LaTeX si l’école l’exige.