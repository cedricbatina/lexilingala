# AGENTS.md — lexilingala-app

**Produit** : Lexilingala — dictionnaire **Lingala** (sœur de Lexikongo, ADR-013).  
**Repo** : `D:\works\lectures\lexilingala-app\` · GitHub `cedricbatina/lexilingala`  
**Dev** : `nuxt dev` · port **3005** (≠ Lexikongo 3003 · attention conflit confessions-audio)  
**Prod** : https://lexilingala.vercel.app

## Règles

- **Pas** de fusion marque avec Lexikongo / Kikongo.
- Copy publique : Lingala / Lexilingala — jamais « Lexikongo » résiduel.
- Logos : assets propres (CSO) — fichiers `lexikongo_*` = **dette** documentée.
- Pending admin : comme Lexikongo (approve/reject) · import PDF p.63+ = OCR + dry-run avant apply.
- **Quota auto** : **5**/jour max (`LEXILINGALA_DAILY_SUBMIT_MAX`) — ≠ Lexikongo ≤10.
- API internal : `POST /api/internal/lingala/word|verb` · secret `LL_IMPORT_SECRET` · doc `docs/lingala-import-automation.md`.
- HOLD Infomaniak : pas d’APPLY DB prod sans GO.

## Plan moteur dico

Voir `batina-os/audits/executive-cabinet/PLAN-LEXILINGALA-DIC-ENGINE-2026-08-03.md`.

## PDF source

`grammaire-vocabulaire-lingala-francais.pdf` — vocabulaire à partir de la **page 63** (scan → OCR).
