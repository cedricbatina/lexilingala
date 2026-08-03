# Import Lexilingala — automation (Phase E scaffold)

| Champ | Valeur |
|-------|--------|
| **Quota** | **5**/jour max (`LEXILINGALA_DAILY_SUBMIT_MAX`) — ≠ Lexikongo ≤10 |
| **HOLD** | Pas d’APPLY Infomaniak / prod sans GO |
| **Secret** | `LL_IMPORT_SECRET` · header `x-lingala-import-key` |

## Pipeline

```text
OCR p.63+ → candidates JSON → lingala-daily-submit (5) → [GO] POST /api/internal/lingala/word|verb
```

## Scripts

```powershell
cd D:\works\lectures\lexilingala-app
npm run import:lingala:candidates   # parse OCR → candidats
npm run import:lingala:daily        # lot du jour max 5 (dry-run)
.\scripts\scheduling\install-lingala-daily-task.ps1   # tâche Windows dry-run 07:15
```

## API internal (scaffold)

| Route | Auth |
|-------|------|
| `POST /api/internal/lingala/word` | `LL_IMPORT_SECRET` |
| `POST /api/internal/lingala/verb` | idem |

Utils : `server/utils/pendingLexiconSubmission.js` · `lingalaImportServiceAuth.js`

## Anti-patterns

- Copier quotas Lexikongo (Laman+Bentley)
- APPLY pendant HOLD
- Importer dans la DB Lexikongo (ADR-013)
