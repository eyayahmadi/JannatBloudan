# Chapitre 3 — Analyse des besoins et spécifications

## 3.1 Besoins fonctionnels (synthèse)

Les besoins sont déduits de l'inventaire `../02-INVENTAIRE-FONCTIONNEL` (234 entrées) :

- **Client** : menu multilingue, commande QR, réservations, livraison, paiement en ligne.
- **Staff** : saisie rapide, KDS, refus/remplacement traçable.
- **Caisse** : encaissement, crédit, clôture, TVA.
- **Direction** : catalogue, BI, qualité données, prévision, conformité préparatoire.

## 3.2 Besoins non fonctionnels

- **Performance** : store KDS unique, cache menu invalidé proprement.
- **Sécurité** : RBAC, audit, DevSecOps `[D]`.
- **Maintenabilité** : TypeScript strict, 76 tests Node `[D]`.
- **Disponibilité** : option microservices fault-isolated.
- **i18n** : FR/EN/DE/AR + RTL.

## 3.3 Contraintes

- Contexte fiscal allemand (TVA ; TSE externe).
- Exploitation Vercel + Supabase.
- Pas de DWH séparé dans le périmètre actuel `[C]`.

## 3.4 Traçabilité besoins

Matrice `../corpus-version-zero/34-MATRICE-FONCTIONNALITES-CONCEPTION-REALISATION.md` et `11-MATRICE-DE-TRACABILITE.md`.