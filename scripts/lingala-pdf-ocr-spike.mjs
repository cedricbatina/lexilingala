/**
 * Lexilingala — spike OCR / inventaire PDF vocabulaire Lingala.
 *
 * Source : grammaire-vocabulaire-lingala-francais.pdf
 * Règle produit : démarrer à la page 63 (vocabulaire) — pages avant = grammaire.
 * Preuve inventaire : texte extractible p.63+ ≈ 0 → OCR obligatoire (scan).
 *
 * Usage (dry-run only cette nuit — pas d'APPLY DB) :
 *   node scripts/lingala-pdf-ocr-spike.mjs
 *   node scripts/lingala-pdf-ocr-spike.mjs --from 63 --to 70
 *
 * Phases suivantes (plan PLAN-LEXILINGALA-DIC-ENGINE) :
 *   C = GO OCR moteur · D = parser → JSON candidats FR/EN/(PT) · E = pending admin
 */

import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const DEFAULT_PDF = join(ROOT, 'grammaire-vocabulaire-lingala-francais.pdf')
const VOCAB_START = 63
const OUT_DIR = join(ROOT, 'data', 'lingala-import')

function parseArgs(argv) {
  const args = {
    pdf: DEFAULT_PDF,
    from: VOCAB_START,
    to: VOCAB_START + 7,
    dryRun: true,
  }
  for (let i = 2; i < argv.length; i += 1) {
    const a = argv[i]
    if (a === '--pdf') args.pdf = argv[++i]
    else if (a === '--from') args.from = Number(argv[++i])
    else if (a === '--to') args.to = Number(argv[++i])
    else if (a === '--apply') {
      console.error('[refuse] --apply non supporté tant que Phase C/E n’ont pas de GO Founder + HOLD DB levé.')
      process.exit(2)
    }
  }
  return args
}

function main() {
  const args = parseArgs(process.argv)
  if (!existsSync(args.pdf)) {
    console.error(`[missing] PDF introuvable : ${args.pdf}`)
    process.exit(1)
  }
  if (args.from < VOCAB_START) {
    console.error(`[gate] --from doit être ≥ ${VOCAB_START} (vocabulaire seulement).`)
    process.exit(1)
  }

  mkdirSync(OUT_DIR, { recursive: true })
  const report = {
    product: 'lexilingala',
    pdf: args.pdf,
    vocab_start_page: VOCAB_START,
    range: { from: args.from, to: args.to },
    extractable_text_pages_63_plus: 0,
    ocr_required: true,
    translations: {
      fr: 'source livre (glose)',
      en: 'proposition machine + validation admin',
      pt: 'optionnel même flux',
    },
    next: [
      'GO Phase C : choisir moteur OCR (tesseract local vs cloud) + licence Google Books',
      'Échantillon p.63–70 → JSON candidats LN+FR',
      'EN (+PT) en proposition · jamais publish auto',
      'Portage pendingLexiconSubmission depuis Lexikongo (Phase F)',
    ],
    hold: 'Pas d’APPLY Infomaniak / Vercel DB cette nuit',
    generated_at: new Date().toISOString(),
  }

  const out = join(OUT_DIR, 'ocr-spike-report.json')
  writeFileSync(out, JSON.stringify(report, null, 2), 'utf8')
  console.log(JSON.stringify(report, null, 2))
  console.log(`\n[ok] rapport → ${out}`)
  console.log('[note] Pas d’OCR exécuté ici : spike documentaire. Branchez le moteur après GO Phase C.')
}

main()
