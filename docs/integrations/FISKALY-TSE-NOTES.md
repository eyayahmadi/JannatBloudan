# Intégration TSE (Allemagne) — notes d’architecture future

**Ce dépôt ne contient pas de TSE** et ne prétend pas être conforme KassenSichV pour l’encaissement fiscal allemand.

## Périmètre actuel du logiciel

- Calcul TVA (19 % / 7 %), factures, caisse, `audit_logs`, DataOps réconciliation.
- Paiements Stripe (en ligne / livraison) avec idempotence et bornes.

## Ce qui manquerait pour une exploitation fiscale légale en DE

1. **Technical Security Device (TSE)** certifiée BSI, reliée à chaque transaction de vente encaissée.
2. Export **DSFinV-K** pour contrôle fiscal.
3. Conservation **GoBD** / archivage inaltérable selon politique du gérant.
4. Contrat avec prestataire certifié (souvent **Fiskaly**, autres fournisseurs BSI-listés).

## Schéma d’intégration typique (future)

```text
[Caisse Next.js] --EUR amount--> [API Fiskaly TSS]
       |                                |
       v                                v
 [invoice + audit_log]          signature + transaction export
```

Points d’accroche déjà présents dans le code :

- `app/api/caisse/payment/route.ts` (flux paiement table)
- `lib/caisse/audit.ts` (journal immuable métadonnées)
- Table `audit_logs` (corrélation)

## Recommandation PFE

Décrire l’**écart** dans le mémoire (matrice conformité) sans implémenter de stub API qui renverrait des faux `tss_id`.

Sources à citer : [BSI TR-03153](https://www.bsi.bund.de/) (principe TSE), documentation fournisseur choisi.