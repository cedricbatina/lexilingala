/**
 * Auth service import Lexilingala (secret header).
 * Env : LL_IMPORT_SECRET (ou NUXT_LL_IMPORT_SECRET).
 */
import { createError, getHeader } from 'h3'

export function getLingalaImportSecret() {
  return (
    process.env.LL_IMPORT_SECRET ||
    process.env.NUXT_LL_IMPORT_SECRET ||
    ''
  ).trim()
}

export function assertLingalaImportServiceAuth(event) {
  const secret = getLingalaImportSecret()
  if (!secret) {
    throw createError({
      statusCode: 503,
      statusMessage:
        'Import Lexilingala désactivé : définissez LL_IMPORT_SECRET dans .env',
    })
  }

  const bearer = String(getHeader(event, 'authorization') || '')
    .replace(/^Bearer\s+/i, '')
    .trim()
  const key = String(getHeader(event, 'x-lingala-import-key') || '').trim()

  if (bearer !== secret && key !== secret) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Clé import Lexilingala invalide',
    })
  }
}
