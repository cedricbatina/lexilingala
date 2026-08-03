/**
 * Création pending words/verbs Lexilingala (réutilisable internal + futur port LK).
 * HOLD Infomaniak : n’appeler en apply que si DB locale / GO Founder.
 */
import { createError } from 'h3'
import { getConnection } from './db.config.js'
import { generateUniqueSlug } from './generate-unique-slugs.js'

function filterTranslations(translations) {
  return (translations || []).filter(
    (t) =>
      t &&
      typeof t.language_code === 'string' &&
      t.language_code.trim() !== '' &&
      typeof t.meaning === 'string' &&
      t.meaning.trim() !== '',
  )
}

/** Comptes batch autorisés (alignés contributeurs import — ajuster si besoin). */
export const LL_IMPORT_CONTRIBUTOR_USER_IDS = [2, 6]

export async function createPendingWordSubmission(body) {
  const {
    singular,
    plural = null,
    phonetic = null,
    class_id,
    user_id,
    translations,
  } = body || {}

  if (!singular || !class_id || !user_id) {
    throw createError({
      statusCode: 400,
      statusMessage:
        "Les champs 'singular', 'class_id' et 'user_id' sont obligatoires.",
    })
  }

  const validTranslations = filterTranslations(translations)
  if (!validTranslations.length) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Au moins une traduction valide est requise.',
    })
  }

  if (!LL_IMPORT_CONTRIBUTOR_USER_IDS.includes(Number(user_id))) {
    throw createError({
      statusCode: 400,
      statusMessage: `user_id doit être l’un de : ${LL_IMPORT_CONTRIBUTOR_USER_IDS.join(', ')}`,
    })
  }

  const connection = await getConnection()
  try {
    const [result] = await connection.execute(
      `INSERT INTO pending_words_submissions
        (singular, plural, phonetic, class_id, user_id)
       VALUES (?, ?, ?, ?, ?)`,
      [
        String(singular).trim(),
        plural || null,
        phonetic || null,
        class_id,
        user_id,
      ],
    )
    const submissionId = result.insertId
    const slug = await generateUniqueSlug(connection, singular)
    await connection.execute(
      `INSERT INTO pending_words_slugs (slug, submission_id) VALUES (?, ?)`,
      [slug, submissionId],
    )
    for (const t of validTranslations) {
      await connection.execute(
        `INSERT INTO pending_words_translations (submission_id, language_code, meaning)
         VALUES (?, ?, ?)`,
        [submissionId, t.language_code.trim(), t.meaning.trim()],
      )
    }
    return {
      message: 'Soumission de mot créée avec succès.',
      submission_id: submissionId,
      slug,
    }
  } finally {
    if (connection?.release) connection.release()
    else if (connection?.end) await connection.end()
  }
}

export async function createPendingVerbSubmission(body) {
  const {
    name,
    root,
    suffix = null,
    phonetic = null,
    active_verb = 1,
    derived_verb = 0,
    derived_from = null,
    user_id,
    derived_verb_type_id = null,
    translations,
  } = body || {}

  if (!name || !root || !user_id) {
    throw createError({
      statusCode: 400,
      statusMessage:
        "Les champs 'name', 'root' et 'user_id' sont obligatoires.",
    })
  }

  const validTranslations = filterTranslations(translations)
  if (!validTranslations.length) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Au moins une traduction valide est requise.',
    })
  }

  if (!LL_IMPORT_CONTRIBUTOR_USER_IDS.includes(Number(user_id))) {
    throw createError({
      statusCode: 400,
      statusMessage: `user_id doit être l’un de : ${LL_IMPORT_CONTRIBUTOR_USER_IDS.join(', ')}`,
    })
  }

  const connection = await getConnection()
  try {
    const [result] = await connection.execute(
      `INSERT INTO pending_verbs_submissions
        (name, root, suffix, phonetic, active_verb, derived_verb, derived_from, user_id, derived_verb_type_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        String(name).trim(),
        String(root).trim(),
        suffix || null,
        phonetic || null,
        active_verb ? 1 : 0,
        derived_verb ? 1 : 0,
        derived_from || null,
        user_id,
        derived_verb_type_id || null,
      ],
    )
    const submissionId = result.insertId
    const slug = await generateUniqueSlug(connection, name)
    await connection.execute(
      `INSERT INTO pending_verbs_slugs (slug, submission_id) VALUES (?, ?)`,
      [slug, submissionId],
    )
    for (const t of validTranslations) {
      await connection.execute(
        `INSERT INTO pending_verbs_translations (submission_id, language_code, meaning)
         VALUES (?, ?, ?)`,
        [submissionId, t.language_code.trim(), t.meaning.trim()],
      )
    }
    return {
      message: 'Soumission de verbe créée avec succès.',
      submission_id: submissionId,
      slug,
    }
  } finally {
    if (connection?.release) connection.release()
    else if (connection?.end) await connection.end()
  }
}
