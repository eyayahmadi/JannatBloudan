# Inventaire des captures — Chapitre 5

| Identifiant | Section | Fonctionnalité | Nom fichier | Route | Rôle | Scénario | Éléments visibles | Statut |
|-------------|---------|----------------|-------------|-------|------|----------|-------------------|--------|
| CAP-5.2-01 | 5.2 | Accueil vitrine | cap-01-vitrine-accueil.png | `/` | Visiteur | Ouvrir l'accueil | Hero, menu, langues | Générée (pack) |
| CAP-5.2-02 | 5.2 | Menu multilingue | cap-02-menu-multilingue.png | `/menu` | Visiteur | Bascule FR/DE/EN/AR | Catégories, prix, filtres | Générée |
| CAP-5.2-03 | 5.2 | Connexion | cap-04-authentification-ssr.png | `/login` | Tous | Formulaire login | Champs email/mdp | Générée |
| CAP-5.2-04 | 5.2 | Compte client | cap-05-compte-client.png | `/account` | CLIENT | Profil connecté | Historique, fidélité | Générée |
| CAP-5.2-05 | 5.2 | Refus RBAC | cap-06-rbac-refus-403.png | `/forbidden` | CLIENT | Accès interdit staff | Écran 403 | Générée |
| CAP-5.2-06 | 5.2 | AR RTL | ch5_menu_ar_rtl.png | `/menu?lang=ar` | Visiteur | Langue arabe | `dir=rtl`, texte AR | Manquante |
| CAP-5.2-07 | 5.2 | Promotions | ch5_promotions.png | `/menu` ou `/` | Visiteur | Bandeau actif | Prix promo | Manquante |
| CAP-5.2-08 | 5.2 | Fidélité | ch5_fidelite.png | `/account` | CLIENT | Points cumulés | Solde fidélité | Manquante |
| CAP-5.2-09 | 5.2 | Avis | ch5_reviews.png | `/reviews` | CLIENT | Liste avis | Formulaire / liste | Manquante |
| CAP-5.3-01 | 5.3 | QR mobile | cap-03-commande-qr-mobile.png | `/table/[id]/menu` | Visiteur | Panier actif 375px | Articles, total | Générée |
| CAP-5.3-02 | 5.3 | Admin QR tables | ch5_admin_qr_tables.png | `/admin/restaurant-tables` | ADMIN | Liste tables + QR | QR téléchargeable | Manquante |
| CAP-5.3-03 | 5.3 | Panier / validation | ch5_panier_validation.png | `/table/[id]/menu` | Visiteur | Avant envoi | Bouton commander | Manquante |
| CAP-5.3-04 | 5.3 | POS serveur | ch5_pos_server.png | `/pos` | SERVER | Prise commande | Lignes, table | Manquante |
| CAP-5.4-01 | 5.4 | Plan de salle | cap-08-salle-plan-tables.png | `/server/tables` | SERVER | États multiples | free/occupied/billing | Manquante (placeholder tex) |
| CAP-5.4-02 | 5.4 | Fusion tables | ch5_merge_tables.png | `/server/tables` | SERVER | Fusion 2 tables | Confirmation | Manquante |
| CAP-5.5-01 | 5.5 | KDS cuisine | cap-09-kds-ticket-bilingue.png | `/kitchen/orders` | KITCHEN | File commandes | Statuts + ticket | Manquante |
| CAP-5.5-02 | 5.5 | Bar / Chicha | ch5_kds_bar.png | `/bar/orders` | BAR | File bar | Items routés | Manquante |
| CAP-5.6-01 | 5.6 | Caisse split TVA | cap-10-caisse-split-tva.png | `/caisse` | CASHIER | Paiement fractionné | HT/TVA 19/7 % | Manquante |
| CAP-5.6-02 | 5.6 | Clôture Z | ch5_cloture_z.png | `/caisse` | CASHIER | Clôture journalière | Totaux caisse | Manquante |
| CAP-5.7-01 | 5.7 | Dashboard finance | ch5_admin_finance.png | `/admin/finance` | ADMIN | Synthèse | Recettes/dépenses | Manquante |
| CAP-5.8-01 | 5.8 | Livraison GPS | cap-11-livraison-gps-leaflet.png | `/delivery/track/[id]` | CLIENT | Carte | Marker livreur | Manquante |
| CAP-5.9-01 | 5.9 | Réservation | ch5_reservation_form.png | `/reservation` | Visiteur | Formulaire | Date, couverts | Manquante |
| CAP-5.9-02 | 5.9 | Billet QR | ch5_event_ticket_qr.png | `/events/*` | CLIENT | Billet acheté | QR visible | Manquante |
| CAP-5.10-01 | 5.10 | Catalogue admin | cap-12-admin-catalogue-sync.png | `/admin/menu/products` | ADMIN | Liste produits | Prix, station | Manquante |
| CAP-5.10-02 | 5.10 | Rôles | ch5_admin_users_roles.png | `/admin/users` | ADMIN | Attribution rôle | 8 rôles | Manquante |
| CAP-5.10-03 | 5.10 | Audit | ch5_admin_audit_log.png | `/admin/audit-log` | ADMIN | Journal | Entrées SHA | Manquante |
| CAP-5.11-01 | 5.11 | Stocks | cap-13-admin-ocr-stocks.png | `/admin/inventory` | ADMIN | Alerte seuil | Quantité, seuil | Manquante |
| CAP-5.12-01 | 5.12 | OCR facture | cap-13-admin-ocr-stocks.png | `/admin/supplier-invoices` | ADMIN | Extraction | Score confiance | Manquante |
| CAP-5.13-01 | 5.13 | BI Studio | cap-14-bi-studio-bcg.png | `/admin/bi` | ADMIN | Dashboard | KPI, BCG, heatmap | Manquante |
| CAP-5.14-01 | 5.14 | Ops Hub | cap-15-ops-hub-dataops.png | `/admin/ops-hub` | ADMIN | Score 4D | Lignage | Manquante |
| CAP-5.15-01 | 5.15 | Forecast | cap-16-mlops-forecast.png | `/admin/ai/forecast` | ADMIN | Courbe prévision | IC, dataOrigin | Manquante |
| CAP-5.18-01 | 5.18 | Coordinateur | cap-17-agents-agentops.png | `/admin/ai/coordinator` | ADMIN | 14 agents | live/poc | Manquante |
| CAP-5.19-01 | 5.19 | AgentOps | ch5_agentops_console.png | `/admin/copilot` | ADMIN | Exécution | Statut blocked/ok | Manquante |
| CAP-5.23-01 | 5.23 | Vercel | ch5_vercel_dashboard.png | (hors app) | Ingénieur | Dashboard cloud | Déploiement actif | Manquante |

**Légende statuts :** Générée = présente dans `figures/` du pack ; Manquante = placeholder LaTeX (`\chapFiveCapture` / `\captureOuPlaceholder`) ; Fonctionnalité sans UI = non listée ici (CLI DataOps, etc.).