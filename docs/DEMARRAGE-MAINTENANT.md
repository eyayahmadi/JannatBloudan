# À faire maintenant — Jannat microservices

Tout le code des **5 services + gateway + Docker + branchement Next** est dans le dépôt.  
**La production Vercel reste inchangée** tant que vous n’activez pas le gateway.

---

## Ce que l’IA a déjà fait (rien à refaire)

- Services Fastify : auth (3001), menu (3002), order (3003), reservation (3004), gateway (8080)
- `docker-compose.yml` + RabbitMQ
- Catalogue, admin catalog (lecture), réservations, checkout QR via `USE_API_GATEWAY=1`
- Docs FR (`docs/architecture-microservices.md`, `demo-guide.md`, etc.)
- Builds TypeScript OK avec `NODE_OPTIONS=--use-system-ca` sous Windows

---

## Votre part — 15 minutes (local)

### 1. Docker Desktop

Ouvrir Docker Desktop et attendre qu’il soit **Running**.

### 2. Fichier `.env.microservices` (intervention humaine — secrets)

```powershell
cd C:\Users\MSI\Downloads\pfe-main\pfe-main
copy .env.microservices.example .env.microservices
```

Éditer `.env.microservices` et coller **depuis Supabase** (Settings → Database → Connection string → **URI**, mode transaction ou session) :

| Variable | Contenu |
|----------|---------|
| `MENU_DATABASE_URL` | `postgresql://postgres.[ref]:[MOT_DE_PASSE]@...pooler.supabase.com:6543/postgres` |
| `ORDER_DATABASE_URL` | **même URL** (transition — ownership logique) |
| `RESERVATION_DATABASE_URL` | **même URL** |
| `AUTH_DATABASE_URL` | **même URL** |
| `SUPABASE_URL` | `https://xxxx.supabase.co` (déjà dans `.env.local`) |
| `SUPABASE_JWT_SECRET` | Settings → API → JWT Secret |
| `INTERNAL_SERVICE_TOKEN` | Une chaîne longue au hasard (ex. `openssl rand -hex 32`) |

> **Ne jamais committer** `.env.microservices`.  
> **Ne pas** lancer de seeds / migrations destructives sur la prod.

### 3. Démarrer la stack

```powershell
$env:NODE_OPTIONS="--use-system-ca"   # si npm se plaint des certificats
npm run microservices:compose:up
npm run microservices:compose:ps
npm run microservices:smoke
```

Attendu : conteneurs **healthy** (menu/order peuvent être `unhealthy` si URL DB fausse).

### 4. Test rapide navigateur

- http://localhost:8080/health  
- http://localhost:8080/api/menu  
- http://localhost:3002/docs  

### 5. Frontend local avec microservices

Dans `.env.local` **en plus** de Supabase existant :

```env
USE_API_GATEWAY=1
NEXT_PUBLIC_API_GATEWAY_URL=http://localhost:8080
```

Puis :

```powershell
npm run dev
```

Vérifier : site + QR menu + réservation + commande QR test (table + produit réel).

---

## Votre part — plus tard (PFE / prod)

| Action | Pourquoi humain |
|--------|-----------------|
| **Ne pas** mettre `USE_API_GATEWAY=1` sur Vercel maintenant | Le backend Docker n’est pas encore sur Internet |
| Louer un VPS / Railway / Fly.io pour Docker + RabbitMQ | Vercel ne fait pas tourner RabbitMQ |
| URL HTTPS publique du gateway → `NEXT_PUBLIC_API_GATEWAY_URL` sur Vercel | Le navigateur doit joindre le gateway |
| Captures d’écran du `demo-guide.md` | Rapport école |
| Approbation écrite avant **séparation physique** des bases Postgres | Évite de casser la prod |

---

## Si quelque chose échoue

| Symptôme | Correction |
|----------|------------|
| `UNABLE_TO_VERIFY_LEAF_SIGNATURE` | `$env:NODE_OPTIONS="--use-system-ca"` puis `npm install` |
| Menu service `unhealthy` / 500 sur `/api/menu` | Vérifier `MENU_DATABASE_URL` (mot de passe, pooler 6543) |
| QR commande 400 Unknown product | `productId` UUID réel depuis `/api/menu` |
| RPC `insert_table_order_with_items` | Exécuter le SQL `scripts/68-qr-order-checkout.sql` dans Supabase **une fois** (si pas déjà fait en prod) |

---

## Ce qui reste volontairement monolithique

Pour limiter le risque prod : **caisse POS**, enrichissement menu (modifiers/i18n), stations temps réel, paiements avancés — toujours via Next/Supabase.  
Documenté honnêtement dans `docs/architecture-microservices.md` pour le rapport.