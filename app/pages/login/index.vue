<template>
  <main
    class="page-auth"
    aria-labelledby="login-hero-title"
  >
    <LkPageHero
      id="login-hero-title"
      :eyebrow="tt('auth.login.kicker', 'Lexilingala · Espace membre')"
      :title="tt('auth.login.pageTitle', 'Connexion à votre compte Lexilingala')"
      :description="
        tt(
          'auth.login.heroDescription',
          'Connectez-vous pour proposer des mots, verbes et expressions en Lingala, suivre vos contributions et retrouver vos favoris.'
        )
      "
      :side-aria-label="
        tt(
          'auth.login.sideAria',
          'Formulaire de connexion et accès à votre espace Lexilingala'
        )
      "
    >
      <!-- Actions du hero : CTA inscription -->
      <template #actions>
        <NuxtLink
          to="/register"
          class="auth-hero-btn auth-hero-btn--ghost"
        >
          <i class="fas fa-user-plus" aria-hidden="true"></i>
          <span>
            {{
              tt(
                'auth.login.registerLink',
                'Pas encore de compte ? Inscrivez-vous gratuitement'
              )
            }}
          </span>
        </NuxtLink>
      </template>

      <!-- Meta : petit rappel sur l’activation / sécurité -->
      <template #meta>
        <p class="auth-meta my-2">
          <i class="fas fa-shield-alt" aria-hidden="true"></i>
          <span>
            {{
              tt(
                'auth.login.metaSecurity',
                'Votre adresse e-mail sert uniquement à la gestion de votre compte et à l’activation de votre profil Lexilingala.'
              )
            }}
          </span>
        </p>
         <!-- Carte info / rappel -->
          <section
            class="auth-side__card my-3"
            aria-labelledby="auth-side-login-title"
          >
            <h2
              id="auth-side-login-title"
              class="auth-side__title"
            >
              {{ tt('auth.login.sideTitle', 'Retrouvez votre espace Lexilingala') }}
            </h2>
            <ul class="auth-side__list">
              <li>
                <i class="fas fa-book-open" aria-hidden="true"></i>
                <span>
                  {{
                    tt(
                      'auth.login.sideBenefit1',
                      'Poursuivez vos contributions au dictionnaire Lingala.'
                    )
                  }}
                </span>
              </li>
              <li>
                <i class="fas fa-history" aria-hidden="true"></i>
                <span>
                  {{
                    tt(
                      'auth.login.sideBenefit2',
                      'Consultez l’historique de vos ajouts et modifications.'
                    )
                  }}
                </span>
              </li>
              <li>
                <i class="fas fa-star" aria-hidden="true"></i>
                <span>
                  {{
                    tt(
                      'auth.login.sideBenefit3',
                      'Retrouvez plus rapidement vos entrées favorites.'
                    )
                  }}
                </span>
              </li>
            </ul>
          </section>
      </template>

      <!-- Colonne de droite : petite carte + formulaire de connexion -->
      <template #side>
        <aside class="auth-side">
         

          <!-- Formulaire de connexion (composant Login.vue) -->
          <section
            class="auth-side__form-wrapper"
            aria-label="Formulaire de connexion à Lexilingala"
          >
            <Login />
          </section>
        </aside>
      </template>
    </LkPageHero>
  </main>
</template>

<script setup>
import Login from '~/components/Login.vue';
import LkPageHero from '@/components/LkPageHero.vue';
import { useI18n } from 'vue-i18n';
import { useSeoMeta, useHead } from '#imports';

const { t } = useI18n();

// helper i18n avec fallback lisible
const tt = (key, fallback) => {
  const res = t(key);
  return res === key ? fallback : res;
};

// SEO : titre + description i18n avec fallback FR
const seoTitle = tt('auth.login.meta.title', 'Connexion à Lexilingala');
const seoDescription = tt(
  'auth.login.meta.description',
  "Connectez-vous à votre compte Lexilingala pour contribuer au dictionnaire Lingala et accéder à votre espace personnel."
);

// Balises meta / Open Graph
useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogType: 'website',
  ogUrl: 'https://lexilingala.vercel.app/login',
  ogSiteName: 'Lexilingala',
  // Page de login → en général on ne l’indexe pas
  robots: 'noindex, nofollow, noimageindex',
});

// JSON-LD basique pour la page de connexion
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: seoTitle,
  description: seoDescription,
  url: 'https://lexilingala.vercel.app/login',
  inLanguage: 'fr',
  isPartOf: {
    '@type': 'WebSite',
    name: 'Lexilingala',
    url: 'https://lexilingala.vercel.app',
  },
};

useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify(jsonLd),
    },
  ],
});
</script>

<style scoped>
.page-auth {
  max-width: 1120px;
  margin: 0 auto;
  padding: 1.75rem 1.25rem 2.5rem;
}

/* Bouton dans le slot #actions (CTA inscription) */
.auth-hero-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 1rem;
  border-radius: 999px;
  border: 1px solid transparent;
  font-size: 0.9rem;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition:
    background 0.15s ease,
    color 0.15s ease,
    box-shadow 0.15s ease,
    transform 0.08s ease,
    border-color 0.15s ease;
}

.auth-hero-btn--ghost {
  background: var(--surface-elevated, #ffffff);
  color: var(--primary, #2563eb);
  border-color: rgba(148, 163, 184, 0.8);
}

.auth-hero-btn--ghost:hover,
.auth-hero-btn--ghost:focus-visible {
  outline: none;
  background: rgba(37, 99, 235, 0.06);
  border-color: var(--primary, #2563eb);
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.14);
  transform: translateY(-1px);
}

/* Meta sous les boutons du hero */
.auth-meta {
  margin: 0.4rem 0 0;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.86rem;
  color: var(--text-muted, #6b7280);
}

.auth-meta i {
  color: var(--primary, #2563eb);
}

/* Colonne de droite : carte + formulaire */
.auth-side {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.auth-side__card {
  border-radius: 1rem;
  padding: 0.9rem 1rem;
  background: var(--surface-elevated, #ffffff);
  border: 1px solid var(--border-subtle, rgba(148, 163, 184, 0.6));
  box-shadow: 0 16px 34px rgba(15, 23, 42, 0.08);
}

.auth-side__title {
  margin: 0 0 0.4rem;
  font-size: 0.98rem;
  font-weight: 600;
  color: var(--text-default, #111827);
}

.auth-side__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  font-size: 0.9rem;
  color: var(--text-muted, #4b5563);
}

.auth-side__list li {
  display: flex;
  align-items: flex-start;
  gap: 0.4rem;
}

.auth-side__list i {
  margin-top: 0.08rem;
  font-size: 0.9rem;
  color: var(--primary, #2563eb);
}

/* Wrapper du formulaire dans la colonne de droite */
.auth-side__form-wrapper {
  max-width: 460px; /* ton Login.vue gère déjà sa propre carte */
}

/* Mobile */
@media (max-width: 640px) {
  .page-auth {
    padding-inline: 1rem;
  }
}
</style>
