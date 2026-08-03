/**
 * Apply full privacy body translations (hosting → update) for en/it/pt/es/ru/zh.
 * Source of truth for FR remains locales/fr.json.
 *
 *   node scripts/i18n-apply-privacy-bodies.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const localesDir = path.join(root, 'i18n', 'locales')

const packs = {
  ...JSON.parse(fs.readFileSync(path.join(root, 'i18n', 'privacy-bodies-partial.json'), 'utf8')),
  ...JSON.parse(fs.readFileSync(path.join(root, 'i18n', 'privacy-bodies-pt-es.json'), 'utf8')),
  ...JSON.parse(fs.readFileSync(path.join(root, 'i18n', 'privacy-bodies-ru-zh.json'), 'utf8')),
}

const SECTION_KEYS = [
  'hosting',
  'legalBasis',
  'data',
  'retention',
  'recipients',
  'transfers',
  'security',
  'cookies',
  'rights',
  'contact',
  'law',
  'update',
]

for (const [locale, sections] of Object.entries(packs)) {
  const file = path.join(localesDir, `${locale}.json`)
  const j = JSON.parse(fs.readFileSync(file, 'utf8'))
  for (const key of SECTION_KEYS) {
    if (!sections[key]) throw new Error(`Missing ${locale}.${key}`)
    j.privacy.sections[key] = sections[key]
  }
  // Keep existing intro/responsible if already localized; bump FR update date too via separate pass
  fs.writeFileSync(file, JSON.stringify(j, null, 2) + '\n')
  console.log('applied', locale, SECTION_KEYS.length, 'sections')
}

// Align FR update date
{
  const file = path.join(localesDir, 'fr.json')
  const j = JSON.parse(fs.readFileSync(file, 'utf8'))
  if (j.privacy?.sections?.update?.body) {
    j.privacy.sections.update.body = j.privacy.sections.update.body.replace(
      /Date de dernière mise à jour : .+$/m,
      'Date de dernière mise à jour : 3 août 2026.',
    )
  }
  fs.writeFileSync(file, JSON.stringify(j, null, 2) + '\n')
  console.log('fr update date aligned')
}

console.log('done')
