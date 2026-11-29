# Excellence upgrade — corrective mapping

## 1. Microservices pas primaires en prod

| Avant | Après |
|-------|--------|
| `USE_API_GATEWAY=0` par défaut | Mode `MICROSERVICES_PRIMARY=1` (local) dans `.env.local.microservices-primary.example` |
| Repli Supabase silencieux | Si PRIMARY : **pas de repli** (`allowMonolithFallback`) |
| — | BFF `lib/microservices/bff-proxy.ts` + proxy `/api/categories`, admin POST catégories |
| — | `docker-compose.prod.yml` + `.env.production.microservices.example` |

**Prod Vercel** : inchangée jusqu’à ton push + variables HTTPS.

## 2. Monolithe caisse / stations / IA

| Domaine | Statut honnête |
|---------|----------------|
| Menu lecture/écriture catégories (PRIMARY) | via Menu Service |
| Menu modifiers/variants (lecture admin) | Menu Service `/admin/catalog` + extras SQL |
| Caisse, paiements, stations temps réel, IA | **Monolithe** (hors deadline complète) |

## 3. E2E / charge

| Livrable | Fichier |
|----------|---------|
| E2E microservices | `e2e/microservices-primary.spec.ts` |
| k6 smoke | `tests/load/k6-menu-smoke.js` |
| Commandes | `npm run test:e2e:microservices`, `npm run test:load:k6` |

## 4. i18n admin

| Action |
|--------|
| Audit soft toujours ~665 candidats |
| Priorité : pages menu admin — utiliser `useI18n` (pattern `admin/purchases`) |

## 5. Profondeur technique

Démonstration cible : **menu gateway** + **checkout QR** + **RabbitMQ** + tests automatisés.

## Validation

```powershell
npm run typecheck
npm run build
$env:NODE_OPTIONS="--use-system-ca"
npm run microservices:install:win
docker compose --env-file .env.microservices up -d
$env:MICROSERVICES_PRIMARY="1"; npm run test:e2e:microservices
```

k6 : installer [k6](https://k6.io) puis `npm run test:load:k6`.