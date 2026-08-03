#!/usr/bin/env node
/**
 * Lexilingala — lot journalier dry-run (**max 5** soumissions).
 *
 * ATTENTION : ne PAS calquer Lexikongo (Laman + Bentley + … ≫ 5/jour).
 * Quota LL = LEXILINGALA_DAILY_SUBMIT_MAX (5) mots et/ou verbes.
 *
 * HOLD : défaut --dry-run · pas d'APPLY Infomaniak sans GO.
 *
 * Usage:
 *   node scripts/lingala-daily-submit.mjs
 *   node scripts/lingala-daily-submit.mjs --from-candidates
 *   node scripts/lingala-daily-submit.mjs --apply   # bloqué tant que HOLD / pas d'API
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { LEXILINGALA_DAILY_SUBMIT_MAX } from '../app/utils/lingalaImportPolicy.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const candLatest = path.join(
  root,
  'data',
  'lingala-import',
  'candidates',
  'candidates-dry-run-latest.json'
)
const progressFile = path.join(
  root,
  'data',
  'lingala-import',
  'daily-submit-progress.json'
)
const outDir = path.join(root, 'data', 'lingala-import', 'daily-batches')

const args = process.argv.slice(2)
const apply = args.includes('--apply')
const dryRun = !apply

function loadProgress() {
  try {
    if (fs.existsSync(progressFile)) {
      return JSON.parse(fs.readFileSync(progressFile, 'utf8'))
    }
  } catch {
    /* ignore */
  }
  return { cursor: 0, days: {} }
}

function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

/** Stub EN : glose FR → proposition minimale à valider admin (pas de MT API). */
function stubEn(candidate) {
  const fr = String(candidate.headword_fr || '').trim()
  const gloss = String(candidate.gloss_fr || '').trim().slice(0, 120)
  return {
    text: fr ? `[EN stub from FR] ${fr}` : null,
    gloss_hint: gloss || null,
    status: 'stub',
    needs_admin: true,
    source: 'lexilingala-daily-stub'
  }
}

function inferKind(candidate) {
  const g = String(candidate.gloss_fr || '').toLowerCase()
  if (/\bv\.?\s*[an]\b|\bv\.a\b|\bv\.n\b|verbe/.test(g)) return 'verb'
  return 'word'
}

function main() {
  if (!fs.existsSync(candLatest)) {
    console.error('Missing candidates file:', candLatest)
    process.exit(1)
  }

  const payload = JSON.parse(fs.readFileSync(candLatest, 'utf8'))
  const all = Array.isArray(payload.candidates) ? payload.candidates : []
  const progress = loadProgress()
  const day = todayKey()

  if (progress.days[day]?.count >= LEXILINGALA_DAILY_SUBMIT_MAX) {
    console.log(
      JSON.stringify(
        {
          day,
          skipped: true,
          reason: `quota déjà atteint (${LEXILINGALA_DAILY_SUBMIT_MAX}/jour)`,
          previous: progress.days[day]
        },
        null,
        2
      )
    )
    return
  }

  const already = Number(progress.days[day]?.count || 0)
  const room = LEXILINGALA_DAILY_SUBMIT_MAX - already
  let cursor = Number(progress.cursor || 0)
  const batch = []

  while (batch.length < room && cursor < all.length) {
    const c = all[cursor]
    cursor += 1
    if (!c || c.confidence === 'low') continue
    if (!c.ln_candidates?.length) continue
    const kind = inferKind(c)
    const ln = c.ln_candidates[0]
    batch.push({
      kind,
      headword_fr: c.headword_fr,
      lemma_ln: ln,
      ln_alternates: c.ln_candidates.slice(1),
      gloss_fr: c.gloss_fr,
      en: stubEn(c),
      pt: { text: null, status: 'optional', needs_admin: true },
      source_page: c.source_page,
      confidence: c.confidence,
      status: dryRun ? 'dry-run' : 'apply-blocked',
      needs_admin: true
    })
  }

  fs.mkdirSync(outDir, { recursive: true })
  const batchFile = path.join(outDir, `batch-${day}.json`)
  const report = {
    generated_at: new Date().toISOString(),
    product: 'lexilingala',
    attention:
      'QUOTA LL = 5/jour — Lexikongo = Laman (~40–50) + Bentley (15) ≫ 5 ; ne pas copier',
    daily_max: LEXILINGALA_DAILY_SUBMIT_MAX,
    day,
    dry_run: dryRun,
    apply: false,
    hold_infomaniak: true,
    already_today: already,
    selected: batch.length,
    cursor_before: progress.cursor,
    cursor_after: cursor,
    batch
  }

  if (apply) {
    console.error(
      'APPLY bloqué (HOLD Infomaniak + API internal LL pas encore branchée). Utiliser --dry-run.'
    )
    process.exit(2)
  }

  fs.writeFileSync(batchFile, JSON.stringify(report, null, 2), 'utf8')
  fs.writeFileSync(
    path.join(outDir, 'batch-latest.json'),
    JSON.stringify(report, null, 2),
    'utf8'
  )

  progress.cursor = cursor
  progress.days[day] = {
    count: already + batch.length,
    file: batchFile,
    at: report.generated_at
  }
  fs.writeFileSync(progressFile, JSON.stringify(progress, null, 2), 'utf8')

  console.log(
    JSON.stringify(
      {
        day,
        selected: batch.length,
        daily_max: LEXILINGALA_DAILY_SUBMIT_MAX,
        batchFile,
        sample: batch
      },
      null,
      2
    )
  )
}

main()
