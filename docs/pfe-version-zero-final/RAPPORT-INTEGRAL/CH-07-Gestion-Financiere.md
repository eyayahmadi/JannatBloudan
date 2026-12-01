# Chapitre 7 — Gestion financière et automatisation comptable opérationnelle

## 7.1 Périmètre honnête

Ce chapitre couvre la **gestion de caisse et facturation** dans l'ERP : TVA, remises, paiements, crédit client, clôtures, exports. Il ne constitue **pas** une comptabilité légale allemande complète ni un module **TSE** certifié.

## 7.2 Hypothèse prix TTC

Les prix menu sont traités comme **TTC**. La conversion vers HT et TVA utilise l'algorithme à centimes entiers documenté au chapitre scientifique (`../06-MECANISMES-SCIENTIFIQUES-ET-TECHNIQUES.md`).

**Exemple numérique** : 10,00 € à 19 % → HT 8,40 €, TVA 1,60 € — validé par `test:tax` `[D]`.

## 7.3 Dualité 7 % / 19 %

Les tests d'intégrité financière `[D]` couvrent le double taux allemand (sur place vs emporter). L'étudiante doit aligner le commentaire legacy « Tunisia » dans `calculate-tax.ts` avec la narration allemande du mémoire (incohérence documentée, non corrigée en lecture seule).

## 7.4 Remises et offres

Le plafonnement des remises évite les totaux négatifs — test explicite. Les offres promotionnelles passent par `offer-math.ts` et `invoice-apply-offer`.

## 7.5 Paiements Stripe

Route durcie (EUR, rate limiting, idempotence) `[C]` — voir fiche API approfondie.

## 7.6 Crédit client

Logique serveur via RPC `recompute_invoice_credit_state` — valoriser la **cohérence récalculee** plutôt que la saisie manuelle d'un solde.

## 7.7 Audit

Chaîne de hachage sur événements caisse — contribution sécurité + finance.

## 7.8 Conformité DE

Panneau `de-fiscal-readiness` et onglet Ops Hub : **préparation** KassenSichV / DSFinV-K. Distinction claire avec intégration Fiskaly future.

[FIGURE 7.1 — Caisse — voir sections réalisation module D]