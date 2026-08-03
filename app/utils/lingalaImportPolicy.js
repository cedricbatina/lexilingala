/**
 * Politique import Lexilingala — DISTINCTE de Lexikongo.
 *
 * Lexikongo a **plusieurs** sources PDF (ne pas réduire à Laman seul) :
 *   - Laman  : ~40–50/j si dual users (20 noms×2 + 10 verbes×2)
 *   - Bentley: BENTLEY_DAILY_MAX = 15/j (script séparé, glosses EN prioritaires)
 *   Total Lexikongo ≫ 5 — voir `docs/laman-import-automation.md` + `bentleyImportPolicy.js`
 *
 * Lexilingala : **EXACTEMENT 5** soumissions max / jour calendaire
 *   (mots et/ou verbes confondus — pas 5+5).
 *
 * Ne pas copier les quotas Laman ni Bentley ici.
 */
export const LEXILINGALA_DAILY_SUBMIT_MAX = 5

/** Alias explicite pour scripts / docs */
export const LL_DAILY_MAX = LEXILINGALA_DAILY_SUBMIT_MAX

export const LL_IMPORT_POLICY = {
  product: 'lexilingala',
  dailyMax: LEXILINGALA_DAILY_SUBMIT_MAX,
  mix: 'words_and_or_verbs',
  notLexikongoQuota: true,
  note: 'Lexikongo = Laman + Bentley (et plus) ; LL = 5/j only',
  holdApplyUntil: 'infomaniak-hold-lifted',
}
