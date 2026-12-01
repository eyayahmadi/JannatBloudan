# Actions Manuelles Strictement Indispensables (Étudiant) — Jannat Bloudan

Toutes les corrections de code, correctifs de sécurité (`Next.js 16.4.6`, `axios 1.21.1`, `zod 4.6.7`), installations locales (`Playwright WebKit 26.4`), renforcements DataOps/MLOps/AgentOps et tests locaux réalisables sans accès externe ont été effectués directement dans le dépôt.

Il ne reste que **4 actions strictement externes** nécessitant vos comptes personnels ou votre poste d'hébergement :

---

## 1. Mettre à jour la référence projet Supabase active dans `.env.local`
- **Diagnostic prouvé** : `aws-1-eu-west-1.pooler.supabase.com` répond bien en IPv4 (`18.202.64.2`), mais rejette le tenant `postgres.cddqfgiffgaztgkrcyep` (*`tenant/user not found`*) et `cddqfgiffgaztgkrcyep.supabase.co` renvoie **`NXDOMAIN`**. Cette référence projet n'existe plus ou a été remplacée dans votre compte Supabase.
- **Procédure** :
  1. Ouvrir **Supabase Dashboard** → sélectionner votre projet actif **Jannat Bloudan** (ou restaurer le projet s'il est en pause).
  2. Copier depuis *Project Settings → API* et *Database → Connect (Session Pooler IPv4, port 5432)* vers `.env.local` : `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL`.
  3. Valider en lecture seule :
     ```powershell
     Set-Location "c:\Users\MSI\Downloads\pfe-main\pfe-main"
     npm.cmd run db:test-connection
     npm.cmd run supabase:diagnose
     npm.cmd run dataops:report:production
     npm.cmd run mlops:report:real
     ```
  4. Vérifier que `/api/ai/forecast` (connecté `ADMIN`) bascule sur `dataOrigin: "live_supabase_orders"` si ≥ 28 jours de commandes existent.

---

## 2. Rejouer les rapports DataOps/MLOps sur données réelles (après §1)

```powershell
npm run supabase:diagnose
npm run dataops:report:production
npm run mlops:report:real
```

Les fichiers `DATAOPS-EXECUTION-REPORT-LATEST.md` et `MLOPS-REAL-DATA-REPORT-LATEST.md` doivent passer de **ÉCHEC** à des métriques chiffrées avant la soutenance.

## 3. Git & CI (optionnel pour le mémoire)

La campagne de clôture **n'a pas poussé** de commit. Si vous souhaitez figer ces rapports dans GitHub Actions : `git status` (vérifier qu'aucun `.env*` n'est suivi) → commit → push → onglet Actions.

---

## 4. Exécution Jenkins / Docker Compose sur hôte disposant de Jenkins et Docker (optionnel selon soutenance)
- `jenkins` et `docker` n'étant pas installés sur ce poste Windows, si vous démontrez **Jenkins** en soutenance :
  1. Lancer votre serveur Jenkins/Docker.
  2. Pointer un job Pipeline vers [`Jenkinsfile`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/Jenkinsfile) et configurer les credentials `jannat-supabase-url-optional` / `jannat-supabase-anon-optional`.
  3. Exécuter un build complet et capturer le *Stage View* vert.

---

## 5. Captures d'écran finales & Rédaction du mémoire PFE
- Réaliser les captures live des écrans Admin (`/admin/bi`, `/admin/ops-hub`, `/admin/ai/coordinator`, `/caisse`) une fois reconnecté à Supabase, en suivant [`CAPTURES-CHECKLIST.md`](file:///c:/Users/MSI/Downloads/pfe-main/pfe-main/docs/final-validation/CAPTURES-CHECKLIST.md) (en masquant toute donnée personnelle ou secret).
