# Analyse approfondie du frontend

**Confiance** : inspecté `app/`, `components/`, `lib/hooks/`, `lib/i18n/`.

## 1. Stack et versions

| Technologie | Version (package.json) | Rôle |
|-------------|------------------------|------|
| Next.js | ^16.4.6 | App Router, SSR, RSC |
| React | ^19.2.6 | UI |
| Tailwind CSS | ^4.1.9 | Styles utility-first |
| Radix UI | multiples 1.x/2.x | Design system accessibilité |
| Recharts | 2.15.4 | BI charts |
| Framer Motion | ^12.38 | Animations |
| Sonner | toasts | Feedback |
| next-themes | dark/light | Thème |
| Leaflet | livraison | Cartes |

## 2. Architecture frontend

- **Pages** : 108 routes `page.tsx` — organisation par rôle (`admin`, `server`, `table`, `caisse`, …)
- **Layouts** : `app/layout.tsx` (fonts Outfit/Playfair, Providers, analytics Vercel, `data-scroll-behavior="smooth"` en WT)
- **Composants** : 213+ fichiers TSX — dossiers `admin`, `menu`, `stations`, `caisse`, `site`, `ui`
- **État** : React hooks ; store KDS `useSyncExternalStore` + singleton (`useRealtimeOrders`)

## 3. Navigation et shells

- Admin : `AdminPortalShell`, `admin-portal-nav.tsx`
- Staff : `StaffWorkspaceShell`, `role-workspace-nav.ts`
- QR : `QrTableMenuShell`, navigation catégories chips
- Pattern **workspace par rôle** après login (`dashboardPathForRole`)

## 4. Internationalisation

- Provider : `lib/i18n/context.tsx`
- Packs : FR/EN/DE/AR + sous-espaces admin/caisse/workspace
- RTL arabe : géré UI + E2E
- Traduction dynamique : `auto-translate-dom`, APIs translate
- **Cohérence menu** : même API `GET /api/menu` + invalidation cache cross-tabs (`test:menu-i18n`)

## 5. Responsive et mobile

- Viewport : `maximumScale: 5`, `viewportFit: cover` (`layout.tsx`)
- Body scroll lock : `lib/mobile/body-scroll-lock.ts`, hooks QR/POS
- Historique Git : commits « mobile scroll », « QR checkout »

## 6. Temps réel

- KDS : `realtime-orders-store.ts` (singleton, une sync)
- Menu : `realtime/bus.ts`, BroadcastChannel invalidation
- Indicateur : `RealtimeIndicator.tsx`, `RealtimeSyncProvider.tsx`
- SSR : snapshot vide stable `SERVER_EMPTY_ORDERS` (WT)

## 7. Formulaires et validation

- react-hook-form + zod (pages admin produits)
- Modales : Radix Dialog/Sheet
- Confirmations : `AdminConfirmDialog`

## 8. Erreurs et états vides

- `EmptyState.tsx`, `QrMenuEmptyState`, `PageSkeleton.tsx`
- 403 page : `app/403/page.tsx`
- Toasts Sonner global

## 9. Impression et PDF

- Tickets : `lib/print/kitchen-ticket.ts`
- QR print admin : `TablesQrPrintCenter.tsx`
- Facture PDF : `InvoicePDF.tsx`

## 10. Optimisation images

- `MenuProductImage.tsx`, `resolve-product-image.ts`
- Scripts npm `menu:*:images` (hors runtime client)

## 11. Échanges backend

- Fetch API routes same-origin
- Mode microservices : gateways client via BFF
- Cache menu : headers no-store sur mutations

## 12. Ergonomie par rôle (synthèse)

| Rôle | Priorité UX |
|------|-------------|
| CLIENT QR | Vitesse, panier thumb-friendly, i18n |
| SERVER | Plan tables, saisie rapide |
| KDS | Lisibilité, gros boutons, peu de scroll |
| CAISSE | Floor plan, paiement, clôture |
| ADMIN | Densité information, BI, drag reorder |