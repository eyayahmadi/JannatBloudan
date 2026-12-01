# 13 — Bibliographie, Standards Officiels et Sources à Vérifier

*Conformément aux règles strictes anti-plagiat et d'intégrité scientifique, aucune référence bibliographique fictive n'a été générée. Cette liste distingue les sources normatives/techniques officielles vérifiées par l'architecture du projet des références académiques à rechercher et consulter par l'étudiante via Google Scholar / IEEE Xplore / ACM DL.*

---

## 1. Standards normatifs et référentiels officiels utilisés

1. **ISO/IEC 25010:2023 (et éd. 2011)** — *Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Product quality model*. Organisation Internationale de Normalisation (ISO). *(Utilisé comme grille d'évaluation qualité sans revendication de certification.)*
2. **OWASP Foundation (2021)** — *OWASP Top 10:2021 — The Ten Most Critical Web Application Security Risks*. https://owasp.org/Top10/
3. **OWASP Foundation (2023)** — *OWASP API Security Top 10 (2023)*. https://owasp.org/API-Security/
4. **OWASP Foundation** — *OWASP Application Security Verification Standard (ASVS)*. https://owasp.org/www-project-application-security-verification-standard/
5. **OWASP Foundation (2025)** — *OWASP Top 10 for Large Language Model Applications & Generative AI Security*. https://genai.owasp.org/
6. **OWASP CycloneDX** — *CycloneDX Software Bill of Materials (SBOM) Specification v1.5*. https://cyclonedx.org/
7. **W3C (2023)** — *Web Content Accessibility Guidelines (WCAG) 2.2*. https://www.w3.org/TR/WCAG22/

---

## 2. Cadre réglementaire allemand & européen (à citer avec sources officielles BMF / BSI / EUR-Lex)

8. **Umsatzsteuergesetz (UStG)** — § 12 Steuersätze (taux normal 19 % et taux réduit 7 % applicables à la restauration sur place vs à emporter en Allemagne). Source officielle : *Gesetze im Internet* (Bundesministerium der Justiz).
9. **Abgabenordnung (AO) § 146a & Kassensicherungsverordnung (KassenSichV)** — Obligations relatives aux systèmes d'enregistrement électroniques de caisse et aux modules techniques de sécurité (**TSE** certifiés **BSI**). Source officielle : Bundesministerium der Finanzen (BMF) & BSI (*TR-03153*).
10. **GoBD** — *Grundsätze zur ordnungsmäßigen Führung und Aufbewahrung von Büchern, Aufzeichnungen und Unterlagen in elektronischer Form sowie zum Datenzugriff* (BMF).
11. **DSFinV-K** — *Digitale Schnittstelle der Finanzverwaltung für Kassensysteme* (Bundeszentralamt für Steuern).
12. **Règlement (UE) 2016/679 (RGPD / DSGVO)** — Protection des personnes physiques à l'égard du traitement des données à caractère personnel. Source : EUR-Lex.

---

## 3. Documentation officielle des technologies vérifiées dans le dépôt

13. **Vercel / Next.js Documentation** — *Next.js 16 App Router, Server/Client Components & Turbopack*. https://nextjs.org/docs
14. **PostgreSQL Global Development Group** — *PostgreSQL Documentation (ACID, Triggers, PL/pgSQL, Row Security Policies)*. https://www.postgresql.org/docs/
15. **Supabase Documentation** — *Auth, Row Level Security, Realtime, Storage & pgvector*. https://supabase.com/docs
16. **Fastify Documentation** — *Fast and low overhead web framework for Node.js*. https://fastify.dev/docs/latest/
17. **RabbitMQ Documentation** — *Topic Exchanges, Persistent Messages & Dead Letter Exchanges*. https://www.rabbitmq.com/docs
18. **Playwright Documentation** — *Cross-browser End-to-End Testing (Chromium, WebKit)*. https://playwright.dev/docs/intro
19. **Stripe API Reference** — *PaymentIntents & Idempotent Requests*. https://docs.stripe.com/api
20. **OpenAI API Documentation** — *Chat Completions & Text Embeddings (`text-embedding-3-small`)*. https://platform.openai.com/docs

---

## 4. Pistes bibliographiques académiques à rechercher et valider par l'étudiante (État de l'art)

*(À consulter sur IEEE Xplore, ACM Digital Library, ScienceDirect ou Springer et citer avec DOI vérifié :)*
- **Business Intelligence & Menu Engineering** : travaux fondateurs de Kasavana & Smith (*Menu Engineering — Matrice Stars / Plowhorses / Puzzles / Dogs*) et littérature sur la BI temps réel en PME/restauration.
- **DataOps & Data Governance** : principes de gouvernance des données, lignage (*Data Lineage*) et contrôle qualité multi-dimensions (Complétude, Unicité, Validité, Fraîcheur).
- **MLOps & Prévision des séries temporelles** : validation croisée à origine glissante (*Rolling-Origin / Expanding-Window Cross-Validation*, Hyndman & Athanasopoulos — *Forecasting: Principles and Practice*, https://otexts.com/fpp3/), régression Ridge et prévention des fuites temporelles (*Temporal Data Leakage*).
- **LLMOps, RAG & AgentOps** : *Retrieval-Augmented Generation* (Lewis et al.), sécurité contre les *Prompt Injections* directes et indirectes (Greshake et al.).
- **Architectures Microservices & Résilience** : Sam Newman (*Building Microservices*), patron *API Gateway*, *Fault Isolation* et migration progressive (*Strangler Fig Pattern*).
