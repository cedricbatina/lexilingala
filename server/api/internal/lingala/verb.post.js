import { readBody } from 'h3'
import { assertLingalaImportServiceAuth } from '../../../utils/lingalaImportServiceAuth.js'
import {
  createPendingVerbSubmission,
  LL_IMPORT_CONTRIBUTOR_USER_IDS,
} from '../../../utils/pendingLexiconSubmission.js'

export default defineEventHandler(async (event) => {
  assertLingalaImportServiceAuth(event)
  const body = await readBody(event)
  const userId = Number(body?.user_id)
  if (!LL_IMPORT_CONTRIBUTOR_USER_IDS.includes(userId)) {
    throw createError({
      statusCode: 400,
      statusMessage: `user_id doit être l’un de : ${LL_IMPORT_CONTRIBUTOR_USER_IDS.join(', ')}`,
    })
  }
  return createPendingVerbSubmission(body)
})
