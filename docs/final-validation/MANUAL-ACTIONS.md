# Actions Manuelles Restantes (À Réaliser par l'Étudiant) — Jannat Bloudan

Ce document regroupe **l'ensemble consolidé** des actions qui ne peuvent pas ou ne doivent pas être exécutées automatiquement par l'agent (accès comptes externes, connectivité réseau Supabase, push GitHub, déploiement production, captures d'écran de soutenance).

---

## 1. Vérification réseau & connectivité Supabase en local

- **Constat** : Sur ce poste Windows, la résolution DNS de l'hôte Supabase configuré dans `.env.local` a renvoyé `ENOTFOUND` lors des tests locaux.
- **Action manuelle** :
  1. Vérifier votre connexion Internet / DNS (ou l'état actif du projet dans le dashboard Supabase, un projet gratuit inactif pouvant être mis en pause).
  2. Une fois la base joignable, exécuter en lecture seule :
     ```powershell
     Set-Location "c:\Users\MSI\Downloads\pfe-main\pfe-main"
     npm.cmd run db:test-connection
     npm.cmd run dataops:validate
     npm.cmd run dataops:agents:report
     ```
  3. Vérifier depuis le navigateur (connecté en `ADMIN`) que `GET /api/ai/forecast` bascule en `dataOrigin: "live_supabase"` si ≥ 14 jours de commandes existent.

---

## 2. Configuration Jenkins local (si démonstration Jenkins prévue en soutenance)

- Le fichier [`Jenkinsfile`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/Jenkinsfile) est prêt à la racine de `pfe-main/`.
- **Action manuelle** :
  1. Créer un job *Pipeline* dans votre instance Jenkins locale pointant vers ce dépôt (`Pipeline script from SCM` → `Jenkinsfile`).
  2. Déclarer les deux credentials optionnels (`jannat-supabase-url-optional` et `jannat-supabase-anon-optional`) dans *Manage Jenkins → Credentials* (ou utiliser des valeurs placeholder pour un build isolé sans base de production).
  3. Lancer un build et capturer le *Stage View* vert pour la **Figure 15** (`CAPTURES-CHECKLIST.md`).

---

## 3. Revue Git & Push volontaire vers GitHub

- Conformément aux règles de sécurité, **aucun `git commit` ni `git push` automatique n'a été effectué**.
- **Action manuelle** :
  1. Vérifier les fichiers modifiés/créés : `git status` et `git diff --stat`.
  2. S'assurer qu'aucun fichier `.env*` n'apparaît dans `git status`.
  3. Créer un commit propre sur votre branche de travail puis pousser vers GitHub pour déclencher `.github/workflows/ci-cd.yml`.

---

## 4. Mise à jour de sécurité ciblée post-gel (dépendances npm)

- L'audit réel `npm audit --omit=dev` a relevé **1 vulnérabilité critique sur `next@16.2.6`** (corrigée à partir de `next >= 16.2.11`) ainsi que 14 avis `high` sur des dépendances secondaires/transitives.
- **Action manuelle recommandée** (sur une branche dédiée après sauvegarde) :
  1. Mettre à jour `next` vers la dernière patch `16.2.x` (`>= 16.2.11`) : `npm.cmd install next@16.2.11`.
  2. Relancer `npm.cmd run typecheck && npm.cmd run test:all && npm.cmd run build` puis `npm.cmd audit --omit=dev`.
  3. Ne pas exécuter `npm audit fix --force` aveuglément afin d'éviter toute rupture d'API majeure avant la soutenance.

---

## 5. Installation optionnelle de WebKit Playwright (si tests Safari requis)

- Chromium et Mobile Chrome passent à **100 %**. Si vous souhaitez également exécuter les profils `mobile-safari`, `mobile-small` et `tablet` :
  ```powershell
  npx.cmd playwright install webkit
  ```

---

## 6. Réalisation des captures d'écran & rédaction finale du mémoire

- Suivre [`CAPTURES-CHECKLIST.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/CAPTURES-CHECKLIST.md) pour produire les captures d'écran des écrans Admin live (`/admin/bi`, `/admin/ops-hub`, `/admin/ai/coordinator`) et du pipeline CI/CD.
- Intégrer les diagrammes Mermaid de [`ARCHITECTURE-FINAL.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/ARCHITECTURE-FINAL.md) et les tableaux de résultats mesurés de [`TEST-RESULTS.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/TEST-RESULTS.md) et [`AI-EVALUATION-REPORT.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/AI-EVALUATION-REPORT.md) dans votre mémoire.
