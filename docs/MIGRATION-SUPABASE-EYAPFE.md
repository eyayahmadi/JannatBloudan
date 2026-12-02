# Migration vers la nouvelle base Supabase (org **EyaPfe**)

## 1. Récupérer les identifiants (dashboard)

1. [Supabase](https://supabase.com/dashboard) → organisation **EyaPfe** → ton projet Jannat.
2. **Project Settings → API**  
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`  
   - `anon` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`  
   - `service_role` → `SUPABASE_SERVICE_ROLE_KEY` (ne jamais commiter)
3. **Project Settings → Database → Connection string**  
   - Choisir **Session pooler**, **IPv4**, port **5432**  
   - Copier l’URI → `DATABASE_URL`  
   - Ou noter le **mot de passe** DB → `SUPABASE_DB_PASSWORD` + vérifier le **pooler host** (ex. `aws-0-eu-central-1.pooler.supabase.com`) dans `SUPABASE_POOLER_HOST` si différent de l’ancien `aws-1-eu-west-1`.

## 2. Mettre à jour `.env.local`

À la racine du dépôt, édite `.env.local` (crée-le depuis `.env.example` si besoin).

Remplace **toutes** les valeurs qui contenaient `cddqfgiffgaztgkrcyep`.

## 3. Vérifier la connexion

```powershell
cd c:\Users\MSI\Downloads\pfe-main\pfe-main
npm run db:test-connection
npm run supabase:diagnose
```

Tu dois voir une connexion **OK** sur le pooler (pas `tenant not found`).

## 4. Appliquer toutes les migrations (base vide)

```powershell
npm run db:migrate:new
```

Environ **82** fichiers SQL dans `scripts/` (schéma, RLS, menu, caisse, BI, etc.) — durée typique **5–15 min**.

Pour lister sans exécuter :

```powershell
npm run db:migrate:status
```

## 5. Premier compte administrateur

- Soit **Authentication → Users → Add user** dans Supabase, puis lier le rôle `ADMIN` dans `public.users` / `profiles`.  
- Soit route one-shot : `ALLOW_SETUP_ADMIN=1` + `POST /api/setup/first-admin` (voir `.env.example`).  
- Éviter `create_admin.sql` brut sauf si tu maîtrises `auth.users`.

## 6. Aligner la production

**Vercel** → projet → **Environment Variables** : mêmes clés que `.env.local` → redéployer.

## Dépannage

| Symptôme | Action |
|----------|--------|
| `tenant/user not found` | Mauvaise **ref** dans l’URI pooler → recopier depuis Connect |
| `NXDOMAIN` sur `db.<ref>.supabase.co` | Normal en IPv4 → utiliser **pooler** uniquement |
| Migration échoue à mi-parcours | Corriger l’erreur SQL, relancer `db:migrate:env` (reprend après `schema_migrations`) |
| Base déjà partiellement remplie | Ne pas `--force-all` ; contacter / baseline manuel si import ancien |