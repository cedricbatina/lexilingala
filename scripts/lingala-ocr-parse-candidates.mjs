#!/usr/bin/env node
/**
 * Dry-run : OCR pages (p.63+) → JSON candidats LN + glose FR.
 * HOLD : pas d'APPLY DB. EN/PT = stubs pour validation admin.
 *
 * Usage:
 *   node scripts/lingala-ocr-parse-candidates.mjs
 *   node scripts/lingala-ocr-parse-candidates.mjs --pages 63,64,65,66,67,68,69,70
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')
const ocrDir = path.join(root, 'data', 'lingala-import', 'ocr-pages')
const outDir = path.join(root, 'data', 'lingala-import', 'candidates')

const args = process.argv.slice(2)
const pagesArg = args.includes('--pages')
  ? args[args.indexOf('--pages') + 1]
  : '63,64,65,66,67,68,69,70'
const pages = pagesArg.split(',').map((s) => s.trim().padStart(3, '0'))

const HEAD_RE =
  /^([a-zàâäéèêëïîôùûüçœæ][a-zàâäéèêëïîôùûüçœæ'’\-]{1,40}(?:\s*\([^)]{1,20}\))?)\s+(.*)$/i

const LN_TOKEN_RE = /\b([a-z]{2,20})\b/gi

/** Gloses / POS / OCR noise fréquents — ne pas traiter comme LN */
const FR_STOP = new Set(
  `
  va vn na adj adv n in lv v aa nn
  le la les un une des de du et ou au aux en par pour avec sans sur sous dans
  qui que quoi dont ou il elle on nous vous ils elles ce cet cette ces
  est etre etre etre etre se me te lui leur y en ne pas plus moins tres
  faire fait faite faits etre etre etre etre etre
  descendre monter quitter laisser renoncer abattre coup hache crouler
  demoler demolir tuer gater briser detruire etruit detruit
  jeter terre terre par un d une des
  abolir abondamment abondance abondant abonder abord abordage aborder
  aboutir aboyer abreuver abroger absent absorber
  demolir molir demoler
  voir gater quitter laisser renoncer
  `.trim().split(/\s+/)
)


const POS_RE = /\b(v\.?\s*a\.?|v\.?\s*n\.?|adj\.?|adv\.?|n\.?|in\.?|lv\.?)\b/gi

function cleanNoise(s) {
  return s
    .replace(/[|_·•‘’´`]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\s*:\s*/g, ' : ')
    .trim()
}

function looksBantu(token) {
  return /^(mb|nd|ng|nk|nz|bw|kw|kp|gb|ts|pf|mv|mw|ny|lw|sw|y|b|k|l|m|n|p|s|t|w)/.test(
    token
  )
}

function extractTokens(segment, { prefer = false } = {}) {
  const cleaned = cleanNoise(segment)
    .replace(POS_RE, ' ')
    .replace(/[,;.!]/g, ' ')
  const out = []
  const seen = new Set()
  for (const m of cleaned.matchAll(LN_TOKEN_RE)) {
    const t = m[1].toLowerCase()
    if (FR_STOP.has(t)) continue
    if (/[àâäéèêëïîôùûüçœæ]/.test(t)) continue
    if (seen.has(t)) continue
    seen.add(t)
    out.push({ token: t, prefer: prefer || looksBantu(t) })
  }
  return out
}

/**
 * Priorité : segments après « : » (souvent LN), puis reste filtré.
 */
function extractLnCandidates(rest) {
  const cleaned = cleanNoise(rest)
  const parts = cleaned.split(' : ')
  const scored = []
  if (parts.length > 1) {
    for (const after of parts.slice(1)) {
      scored.push(...extractTokens(after, { prefer: true }))
    }
    scored.push(...extractTokens(parts[0], { prefer: false }))
  } else {
    scored.push(...extractTokens(cleaned, { prefer: false }))
  }

  const preferred = scored.filter((x) => x.prefer).map((x) => x.token)
  const other = scored.filter((x) => !x.prefer).map((x) => x.token)
  const merged = [...new Set([...preferred, ...other])]
  return merged.slice(0, 6)
}

function confidenceFor(ln) {
  if (!ln.length) return 'low'
  if (ln.every(looksBantu) || ln.length <= 3) return 'medium'
  return ln.some(looksBantu) ? 'medium' : 'low'
}

function parsePage(pageNo, text) {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
  const candidates = []
  let buf = null

  const flush = () => {
    if (!buf) return
    const rest = buf.restParts.join(' ')
    const ln = extractLnCandidates(rest)
    const glossFr = cleanNoise(rest).replace(POS_RE, '').trim().slice(0, 240)
    if (buf.head && (ln.length || glossFr.length > 3)) {
      candidates.push({
        source_page: Number(pageNo),
        headword_fr: buf.head.toLowerCase(),
        gloss_fr: glossFr,
        ln_candidates: ln,
        en_proposal: null,
        pt_proposal: null,
        confidence: confidenceFor(ln),
        status: 'dry-run',
        needs_admin: true
      })
    }
    buf = null
  }

  for (const raw of lines) {
    if (/^VOCABULAIRE|^[A-Z]\s*$|^\.\s*[A-Z]\s*$/.test(raw)) continue
    const line = cleanNoise(raw.replace(/^\.+\s*/, ''))
    const m = line.match(HEAD_RE)
    if (m && !/^(v\.|adj|adv|n\.|in\.|lv\.)$/i.test(m[1])) {
      flush()
      buf = { head: m[1].replace(/\s+/g, ' '), restParts: [m[2]] }
    } else if (buf) {
      buf.restParts.push(line)
    }
  }
  flush()
  return candidates
}

fs.mkdirSync(outDir, { recursive: true })
const all = []
const reports = []

for (const p of pages) {
  const file = path.join(ocrDir, `page-${p}.txt`)
  if (!fs.existsSync(file)) {
    reports.push({ page: p, error: 'missing ocr txt' })
    continue
  }
  const text = fs.readFileSync(file, 'utf8')
  const cands = parsePage(p, text)
  all.push(...cands)
  reports.push({ page: Number(p), candidates: cands.length, chars: text.length })
}

const byConf = all.reduce(
  (acc, c) => {
    acc[c.confidence] = (acc[c.confidence] || 0) + 1
    return acc
  },
  {}
)

const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)
const outFile = path.join(outDir, `candidates-dry-run-${stamp}.json`)
const payload = {
  generated_at: new Date().toISOString(),
  product: 'lexilingala',
  mode: 'dry-run',
  apply: false,
  hold_infomaniak: true,
  founder_go_visual_deferred: true,
  pages,
  counts: {
    candidates: all.length,
    pages_ok: reports.filter((r) => !r.error).length,
    by_confidence: byConf
  },
  reports,
  sample_review: all.slice(0, 12),
  candidates: all
}
fs.writeFileSync(outFile, JSON.stringify(payload, null, 2), 'utf8')
fs.writeFileSync(
  path.join(outDir, 'candidates-dry-run-latest.json'),
  JSON.stringify(payload, null, 2),
  'utf8'
)

console.log(
  JSON.stringify(
    { outFile, counts: payload.counts, sample: payload.sample_review.slice(0, 5) },
    null,
    2
  )
)
