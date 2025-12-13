START TRANSACTION;

INSERT INTO words
(singular, plural, root, class_id, phonetic, derived_word, derived_from_word, derived_from_verb, is_approved, user_id, number_variability)
VALUES
('Mbongo', NULL, NULL, 99, '[mbóngò]', 0, NULL, NULL, 1, 1, 'plural_only');

SET @word_id := LAST_INSERT_ID();

INSERT INTO slugs (slug, word_id, verb_id, content_type)
VALUES ('mbongo', @word_id, NULL, 'word');

INSERT INTO word_meanings (word_id, language_code, meaning)
VALUES
(@word_id, 'fr', 'Argent'),
(@word_id, 'fr', 'Monnaie'),
(@word_id, 'en', 'Money'),
(@word_id, 'en', 'Currency');

COMMIT;
