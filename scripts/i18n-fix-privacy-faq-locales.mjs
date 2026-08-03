/**
 * One-shot: privacy + FAQ heads for it/pt/ru/zh/es + EN hosting polish.
 * Run: node scripts/i18n-fix-privacy-faq-locales.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dir = path.join(__dirname, '..', 'i18n', 'locales')

const packs = {
  it: {
    privacy: {
      page: {
        eyebrow: 'Lexilingala · Dati e privacy',
        title: 'Informativa sulla privacy',
        subtitle:
          'Come Lexilingala raccoglie, utilizza e protegge i tuoi dati personali.',
        metaHighlight: 'Lexilingala è ospitato in Europa e rispetta il GDPR.',
        primaryCta: 'Cerca nel dizionario',
        secondaryCta: 'Contattaci',
      },
      meta: {
        title: 'Informativa sulla privacy | Lexilingala',
        description:
          'Come Lexilingala raccoglie, utilizza e protegge i tuoi dati personali nell’uso del dizionario Lingala – Francese / Inglese e fonetica.',
      },
      intro: {
        title: 'Protezione dei tuoi dati su Lexilingala',
        lead: 'La presente informativa spiega in modo chiaro come Lexilingala (lexilingala.vercel.app) raccoglie, utilizza e protegge i tuoi dati personali, in conformità al GDPR e al diritto francese applicabile.',
      },
      responsible: {
        title: 'Titolare del trattamento',
        body: 'Il titolare del trattamento dei dati raccolti tramite Lexilingala è Artful Batina Creative Studios (Cédric Batina), con sede a Gradignan (Francia). Lexilingala è un’iniziativa editoriale indipendente dedicata alla preservazione e valorizzazione della lingua Lingala.\n\nPer qualsiasi domanda sui tuoi dati o su questa informativa: contact (at) lexilingala.fr.',
      },
    },
    faq: {
      page: {
        eyebrow: 'Aiuto · FAQ',
        title: 'Domande frequenti',
        subtitle:
          'Come funziona Lexilingala: account, ruoli, contributi, moderazione e privacy.',
        meta: 'Lexilingala è un dizionario collaborativo dedicato al Lingala: ecco come usarlo con tranquillità.',
        primaryCta: 'Cerca una parola o un verbo',
        secondaryCta: 'Scopri l’area contributori',
      },
      meta: {
        title: 'FAQ Lexilingala – Domande frequenti',
        description:
          'Tutto su Lexilingala: account, ruoli, contributi, validazione di parole e verbi, privacy e prossimi sviluppi.',
      },
      general: {
        title: 'Generale',
        description:
          'Le basi per capire cos’è Lexilingala e a cosa serve la piattaforma.',
        items: {
          whatIsLexikongo: {
            q: 'Cos’è Lexilingala?',
            a: 'Lexilingala è un dizionario collaborativo dedicato alla lingua Lingala, con traduzioni in francese e inglese e una fonetica semplificata per facilitare l’apprendimento.',
          },
          whichLanguages: {
            q: 'Quali lingue sono supportate?',
            a: 'Oggi Lexilingala si concentra sul Lingala con traduzioni in francese e inglese. Altre lingue potranno essere aggiunte progressivamente.',
          },
          whoIsItFor: {
            q: 'A chi si rivolge Lexilingala?',
            a: 'Ad apprendenti, parlanti nativi, insegnanti, ricercatori e a chiunque voglia scoprire la lingua Lingala.',
          },
          isItFree: {
            q: 'L’uso di Lexilingala è gratuito?',
            a: 'La consultazione del lessico e la creazione di un account utente sono attualmente gratuite. Puoi sostenere il progetto con contributi o donazioni se lo desideri.',
          },
        },
      },
      accounts: {
        title: 'Account e ruoli',
        description:
          'Capire la differenza tra utente, contributore e amministratore.',
        items: {
          roles: {
            q: 'Quali ruoli esistono su Lexilingala?',
            a: {
              user: '• Utente: può consultare parole, verbi e schede pubbliche.',
              contributor:
                '• Contributore: può proporre nuove parole e verbi che saranno validati da un amministratore.',
              admin:
                '• Amministratore: gestisce le proposte, approva o rifiuta i contenuti e supervisiona la piattaforma.',
            },
          },
          needAccount: {
            q: 'Serve un account per usare Lexilingala?',
            a: 'Puoi consultare il dizionario senza account. Un account è necessario per proporre nuove parole o verbi e seguire le tue proposte.',
          },
          becomeContributor: {
            q: 'Come diventare contributore o contributrice?',
            a: 'Crea un account, poi segnala il tuo interesse a contribuire. Un amministratore potrà attribuirti il ruolo di contributore in base alle esigenze del progetto.',
          },
          emailVerification: {
            q: 'Perché devo verificare la mia e-mail?',
            a: 'La verifica e-mail protegge il tuo account e limita gli abusi. È usata solo per autenticazione e sicurezza.',
          },
        },
      },
    },
    search: {
      wordMeta: 'Lingala · Francese · Inglese · Fonetica',
      verbMeta: 'Verbi in lingala · FR · EN · Fonetica',
      legend: 'Dati in lingala',
      lang: 'Lingala',
    },
  },
  pt: {
    privacy: {
      page: {
        eyebrow: 'Lexilingala · Dados e privacidade',
        title: 'Política de privacidade',
        subtitle:
          'Como o Lexilingala recolhe, utiliza e protege os seus dados pessoais.',
        metaHighlight:
          'O Lexilingala está alojado na Europa e respeita o RGPD.',
        primaryCta: 'Pesquisar no dicionário',
        secondaryCta: 'Contactar-nos',
      },
      meta: {
        title: 'Política de privacidade | Lexilingala',
        description:
          'Como o Lexilingala recolhe, utiliza e protege os seus dados pessoais ao usar o dicionário Lingala – Francês / Inglês e fonética.',
      },
      intro: {
        title: 'Proteção dos seus dados no Lexilingala',
        lead: 'Esta política de privacidade explica de forma clara como o Lexilingala (lexilingala.vercel.app) recolhe, utiliza e protege os seus dados pessoais, em conformidade com o RGPD e o direito francês aplicável.',
      },
      responsible: {
        title: 'Responsável pelo tratamento',
        body: 'O responsável pelo tratamento dos dados recolhidos através do Lexilingala é a Artful Batina Creative Studios (Cédric Batina), com sede em Gradignan (França). O Lexilingala é uma iniciativa editorial independente dedicada à preservação e valorização da língua Lingala.\n\nPara qualquer questão sobre os seus dados ou esta política: contact (at) lexilingala.fr.',
      },
    },
    faq: {
      page: {
        eyebrow: 'Ajuda · FAQ',
        title: 'Perguntas frequentes',
        subtitle:
          'Como funciona o Lexilingala: contas, papéis, contribuições, moderação e privacidade.',
        meta: 'O Lexilingala é um dicionário colaborativo dedicado ao Lingala: eis como usá-lo com confiança.',
        primaryCta: 'Pesquisar uma palavra ou um verbo',
        secondaryCta: 'Descobrir a área de contribuidores',
      },
      meta: {
        title: 'FAQ Lexilingala – Perguntas frequentes',
        description:
          'Tudo sobre o Lexilingala: contas, papéis, contribuições, validação de palavras e verbos, privacidade e próximos desenvolvimentos.',
      },
      general: {
        title: 'Geral',
        description:
          'O essencial para compreender o que é o Lexilingala e para que serve a plataforma.',
        items: {
          whatIsLexikongo: {
            q: 'O que é o Lexilingala?',
            a: 'O Lexilingala é um dicionário colaborativo dedicado à língua Lingala, com traduções em francês e inglês e fonética simplificada para facilitar a aprendizagem.',
          },
          whichLanguages: {
            q: 'Que línguas são suportadas?',
            a: 'Hoje o Lexilingala centra-se no Lingala com traduções para francês e inglês. Outras línguas poderão ser adicionadas progressivamente.',
          },
          whoIsItFor: {
            q: 'A quem se destina o Lexilingala?',
            a: 'A aprendentes, falantes nativos, professores, investigadores e a quem quiser descobrir a língua Lingala.',
          },
          isItFree: {
            q: 'O uso do Lexilingala é gratuito?',
            a: 'A consulta do léxico e a criação de uma conta de utilizador são atualmente gratuitas. Pode apoiar o projeto com contribuições ou donativos se o desejar.',
          },
        },
      },
      accounts: {
        title: 'Contas e papéis',
        description:
          'Compreender a diferença entre utilizador, contribuidor e administrador.',
        items: {
          roles: {
            q: 'Que papéis existem no Lexilingala?',
            a: {
              user: '• Utilizador: pode consultar palavras, verbos e fichas públicas.',
              contributor:
                '• Contribuidor: pode propor novas palavras e verbos que serão validados por um administrador.',
              admin:
                '• Administrador: gere as propostas, aprova ou rejeita conteúdos e supervisiona a plataforma.',
            },
          },
          needAccount: {
            q: 'Preciso de uma conta para usar o Lexilingala?',
            a: 'Pode consultar o dicionário sem conta. É necessária uma conta para propor novas palavras ou verbos e acompanhar as suas submissões.',
          },
          becomeContributor: {
            q: 'Como tornar-me contribuidor ou contribuidora?',
            a: 'Crie uma conta e indique o seu interesse em contribuir. Um administrador poderá atribuir-lhe o papel de contribuidor conforme as necessidades do projeto.',
          },
          emailVerification: {
            q: 'Porque tenho de verificar o meu e-mail?',
            a: 'A verificação de e-mail protege a sua conta e limita abusos. É usada apenas para autenticação e segurança.',
          },
        },
      },
    },
    search: {
      wordMeta: 'Lingala · Francês · Inglês · Fonética',
      verbMeta: 'Verbos em lingala · FR · EN · Fonética',
      legend: 'Dados em lingala',
      lang: 'Lingala',
    },
  },
  ru: {
    privacy: {
      page: {
        eyebrow: 'Lexilingala · Данные и конфиденциальность',
        title: 'Политика конфиденциальности',
        subtitle:
          'Как Lexilingala собирает, использует и защищает ваши персональные данные.',
        metaHighlight: 'Lexilingala размещён в Европе и соответствует GDPR.',
        primaryCta: 'Искать в словаре',
        secondaryCta: 'Связаться с нами',
      },
      meta: {
        title: 'Политика конфиденциальности | Lexilingala',
        description:
          'Как Lexilingala собирает, использует и защищает ваши данные при использовании словаря Lingala – французский / английский и фонетика.',
      },
      intro: {
        title: 'Защита ваших данных в Lexilingala',
        lead: 'Настоящая политика конфиденциальности ясно объясняет, как Lexilingala (lexilingala.vercel.app) собирает, использует и защищает ваши персональные данные в соответствии с GDPR и применимым французским правом.',
      },
      responsible: {
        title: 'Оператор обработки данных',
        body: 'Оператором обработки данных, собираемых через Lexilingala, является Artful Batina Creative Studios (Cédric Batina), расположенная в Gradignan (Франция). Lexilingala — независимая редакционная инициатива, посвящённая сохранению и продвижению языка лингала.\n\nПо вопросам о ваших данных или этой политике: contact (at) lexilingala.fr.',
      },
    },
    faq: {
      page: {
        eyebrow: 'Помощь · FAQ',
        title: 'Частые вопросы',
        subtitle:
          'Как работает Lexilingala: аккаунты, роли, вклад, модерация и конфиденциальность.',
        meta: 'Lexilingala — совместный словарь лингала: вот как им уверенно пользоваться.',
        primaryCta: 'Искать слово или глагол',
        secondaryCta: 'Открыть раздел авторов',
      },
      meta: {
        title: 'FAQ Lexilingala – Частые вопросы',
        description:
          'Всё о Lexilingala: аккаунты, роли, вклад, проверка слов и глаголов, конфиденциальность и планы.',
      },
      general: {
        title: 'Общее',
        description:
          'Основы: что такое Lexilingala и для чего нужна платформа.',
        items: {
          whatIsLexikongo: {
            q: 'Что такое Lexilingala?',
            a: 'Lexilingala — совместный словарь языка лингала с переводами на французский и английский и упрощённой фонетикой для обучения.',
          },
          whichLanguages: {
            q: 'Какие языки поддерживаются?',
            a: 'Сейчас Lexilingala сосредоточен на лингала с переводами на французский и английский. Другие языки могут быть добавлены позже.',
          },
          whoIsItFor: {
            q: 'Для кого предназначен Lexilingala?',
            a: 'Для изучающих, носителей, преподавателей, исследователей и всех, кто хочет открыть для себя язык лингала.',
          },
          isItFree: {
            q: 'Бесплатно ли пользоваться Lexilingala?',
            a: 'Просмотр словаря и создание учётной записи сейчас бесплатны. Вы можете поддержать проект взносами или пожертвованиями.',
          },
        },
      },
      accounts: {
        title: 'Аккаунты и роли',
        description: 'Разница между пользователем, автором и администратором.',
        items: {
          roles: {
            q: 'Какие роли есть в Lexilingala?',
            a: {
              user: '• Пользователь: может просматривать публичные слова, глаголы и карточки.',
              contributor:
                '• Автор: может предлагать новые слова и глаголы на проверку администратору.',
              admin:
                '• Администратор: рассматривает предложения, одобряет или отклоняет материалы и управляет платформой.',
            },
          },
          needAccount: {
            q: 'Нужен ли аккаунт для Lexilingala?',
            a: 'Словарём можно пользоваться без аккаунта. Аккаунт нужен, чтобы предлагать слова или глаголы и отслеживать свои предложения.',
          },
          becomeContributor: {
            q: 'Как стать автором?',
            a: 'Создайте аккаунт и сообщите о желании вносить вклад. Администратор может назначить роль автора по потребностям проекта.',
          },
          emailVerification: {
            q: 'Зачем подтверждать e-mail?',
            a: 'Подтверждение e-mail защищает аккаунт и снижает злоупотребления. Используется только для входа и безопасности.',
          },
        },
      },
    },
    search: {
      wordMeta: 'Лингала · Французский · Английский · Фонетика',
      verbMeta: 'Глаголы лингала · FR · EN · Фонетика',
      legend: 'Данные на лингала',
      lang: 'Лингала',
    },
  },
  zh: {
    privacy: {
      page: {
        eyebrow: 'Lexilingala · 数据与隐私',
        title: '隐私政策',
        subtitle: 'Lexilingala 如何收集、使用并保护您的个人数据。',
        metaHighlight: 'Lexilingala 托管于欧洲，并遵守 GDPR。',
        primaryCta: '在词典中搜索',
        secondaryCta: '联系我们',
      },
      meta: {
        title: '隐私政策 | Lexilingala',
        description:
          '了解 Lexilingala 在您使用林加拉语–法语/英语词典（含语音）时如何收集、使用并保护个人数据。',
      },
      intro: {
        title: '在 Lexilingala 保护您的数据',
        lead: '本隐私政策清晰说明 Lexilingala（lexilingala.vercel.app）如何收集、使用并保护您的个人数据，符合 GDPR 及适用的法国法律。',
      },
      responsible: {
        title: '数据处理负责人',
        body: '通过 Lexilingala 收集的数据由 Artful Batina Creative Studios（Cédric Batina）负责处理，位于法国 Gradignan。Lexilingala 是一项独立的编辑计划，致力于保护并弘扬林加拉语。\n\n如有关于您的数据或本政策的问题：contact (at) lexilingala.fr。',
      },
    },
    faq: {
      page: {
        eyebrow: '帮助 · 常见问题',
        title: '常见问题',
        subtitle: 'Lexilingala 如何运作：账户、角色、贡献、审核与隐私。',
        meta: 'Lexilingala 是面向林加拉语的协作词典——以下说明如何安心使用。',
        primaryCta: '搜索单词或动词',
        secondaryCta: '探索贡献者空间',
      },
      meta: {
        title: 'Lexilingala 常见问题',
        description:
          '关于 Lexilingala：账户、角色、贡献、词条审核、隐私与后续计划。',
      },
      general: {
        title: '概览',
        description: '基础说明：什么是 Lexilingala，平台用途是什么。',
        items: {
          whatIsLexikongo: {
            q: '什么是 Lexilingala？',
            a: 'Lexilingala 是面向林加拉语的协作词典，提供法语与英语翻译，以及便于学习的简化注音。',
          },
          whichLanguages: {
            q: '支持哪些语言？',
            a: '目前 Lexilingala 以林加拉语为主，并提供法语与英语翻译。未来可能逐步增加其他语言。',
          },
          whoIsItFor: {
            q: 'Lexilingala 面向谁？',
            a: '学习者、母语者、教师、研究者，以及所有想了解林加拉语的人。',
          },
          isItFree: {
            q: '使用 Lexilingala 免费吗？',
            a: '查阅词库和创建用户账户目前免费。如愿，您可通过贡献或捐赠支持项目。',
          },
        },
      },
      accounts: {
        title: '账户与角色',
        description: '了解用户、贡献者与管理员的区别。',
        items: {
          roles: {
            q: 'Lexilingala 有哪些角色？',
            a: {
              user: '• 用户：可浏览公开的单词、动词与词条。',
              contributor: '• 贡献者：可提交新单词与动词，供管理员审核。',
              admin: '• 管理员：处理提交、批准或拒绝内容，并监督平台。',
            },
          },
          needAccount: {
            q: '使用 Lexilingala 需要账户吗？',
            a: '无需账户即可查阅词典。提交新词/动词或跟踪提交则需要账户。',
          },
          becomeContributor: {
            q: '如何成为贡献者？',
            a: '创建账户并表明贡献意愿。管理员可按项目需要授予贡献者角色。',
          },
          emailVerification: {
            q: '为何要验证电子邮箱？',
            a: '邮箱验证用于保护账户并减少滥用，仅用于身份验证与安全。',
          },
        },
      },
    },
    search: {
      wordMeta: '林加拉语 · 法语 · 英语 · 注音',
      verbMeta: '林加拉语动词 · 法 · 英 · 注音',
      legend: '林加拉语数据',
      lang: '林加拉语',
    },
  },
}

function patchLegends(j, pack) {
  const walk = (o) => {
    if (!o || typeof o !== 'object') return
    for (const [k, v] of Object.entries(o)) {
      if (k === 'legendKikongo' && typeof v === 'string') o[k] = pack.search.legend
      else if (k === 'metaKikongo' && typeof v === 'string') {
        const low = v.toLowerCase()
        o[k] =
          low.includes('verbe') || low.includes('verb') || low.includes('глагол')
            ? pack.search.verbMeta
            : pack.search.wordMeta
      } else if (typeof v === 'object') walk(v)
    }
  }
  walk(j)
  if (j.details?.common?.kikongoData !== undefined) {
    j.details.common.kikongoData = pack.search.legend
  }
  if (j.search?.form?.language?.kikongo !== undefined) {
    j.search.form.language.kikongo = pack.search.lang
  }
  if (j.verbs?.search?.form?.languageOptions?.kikongo !== undefined) {
    j.verbs.search.form.languageOptions.kikongo = pack.search.lang
  }
}

function apply(locale, pack) {
  const p = path.join(dir, `${locale}.json`)
  const j = JSON.parse(fs.readFileSync(p, 'utf8'))
  j.privacy.page = pack.privacy.page
  j.privacy.meta = pack.privacy.meta
  j.privacy.sections.intro = pack.privacy.intro
  j.privacy.sections.responsible = pack.privacy.responsible

  for (const sec of Object.values(j.privacy.sections)) {
    if (sec?.body && typeof sec.body === 'string') {
      sec.body = sec.body
        .replace(/via le site lexilingala\.fr/g, 'via Lexilingala')
        .replace(/via le site lexilingala\.vercel\.app/g, 'via Lexilingala')
    }
    if (sec?.lead && typeof sec.lead === 'string') {
      sec.lead = sec.lead
        .replace(/le site lexilingala\.fr/g, 'Lexilingala (lexilingala.vercel.app)')
        .replace(
          /le site lexilingala\.vercel\.app/g,
          'Lexilingala (lexilingala.vercel.app)',
        )
    }
  }

  j.faq.page = pack.faq.page
  j.faq.meta = pack.faq.meta
  j.faq.sections.general = pack.faq.general
  j.faq.sections.accounts.title = pack.faq.accounts.title
  j.faq.sections.accounts.description = pack.faq.accounts.description
  j.faq.sections.accounts.items = {
    ...j.faq.sections.accounts.items,
    ...pack.faq.accounts.items,
  }

  patchLegends(j, pack)
  fs.writeFileSync(p, JSON.stringify(j, null, 2) + '\n')
  console.log('OK', locale)
}

for (const [locale, pack] of Object.entries(packs)) apply(locale, pack)

// ES
{
  const p = path.join(dir, 'es.json')
  const es = JSON.parse(fs.readFileSync(p, 'utf8'))
  es.privacy.page = {
    eyebrow: 'Lexilingala · Datos y privacidad',
    title: 'Política de privacidad',
    subtitle: 'Cómo Lexilingala recoge, utiliza y protege sus datos personales.',
    metaHighlight: 'Lexilingala está alojado en Europa y respeta el RGPD.',
    primaryCta: 'Buscar en el diccionario',
    secondaryCta: 'Contactarnos',
  }
  es.privacy.meta.title = 'Política de privacidad | Lexilingala'
  es.privacy.sections.intro = {
    title: 'Protección de sus datos en Lexilingala',
    lead: 'Esta política de privacidad explica de forma clara cómo Lexilingala (lexilingala.vercel.app) recoge, utiliza y protege sus datos personales, conforme al RGPD y al derecho francés aplicable.',
  }
  es.privacy.sections.responsible = {
    title: 'Responsable del tratamiento',
    body: 'El responsable del tratamiento de los datos recogidos a través de Lexilingala es Artful Batina Creative Studios (Cédric Batina), con sede en Gradignan (Francia). Lexilingala es una iniciativa editorial independiente dedicada a preservar y valorar la lengua Lingala.\n\nPara cualquier pregunta sobre sus datos o esta política: contact (at) lexilingala.fr.',
  }
  es.faq.page = {
    eyebrow: 'Ayuda · FAQ',
    title: 'Preguntas frecuentes',
    subtitle:
      'Cómo funciona Lexilingala: cuentas, roles, contribuciones, moderación y privacidad.',
    meta: 'Lexilingala es un diccionario colaborativo dedicado al Lingala: así puedes usarlo con confianza.',
    primaryCta: 'Buscar una palabra o un verbo',
    secondaryCta: 'Descubrir el espacio de colaboradores',
  }
  es.faq.meta = {
    title: 'FAQ Lexilingala – Preguntas frecuentes',
    description:
      'Todo sobre Lexilingala: cuentas, roles, contribuciones, validación de palabras y verbos, privacidad y próximas novedades.',
  }
  es.faq.sections.general = {
    title: 'General',
    description:
      'Lo básico para entender qué es Lexilingala y para qué sirve la plataforma.',
    items: {
      whatIsLexikongo: {
        q: '¿Qué es Lexilingala?',
        a: 'Lexilingala es un diccionario colaborativo dedicado a la lengua Lingala, con traducciones al francés y al inglés, y una fonética simplificada para facilitar el aprendizaje.',
      },
      whichLanguages: {
        q: '¿Qué idiomas están admitidos?',
        a: 'Hoy Lexilingala se centra en el Lingala con traducciones al francés y al inglés. Otros idiomas podrán añadirse progresivamente.',
      },
      whoIsItFor: {
        q: '¿A quién va dirigido Lexilingala?',
        a: 'A aprendices, hablantes nativos, docentes, investigadores y a cualquiera que quiera descubrir la lengua Lingala.',
      },
      isItFree: {
        q: '¿El uso de Lexilingala es gratuito?',
        a: 'Consultar el léxico y crear una cuenta de usuario son actualmente gratuitos. Puede apoyar el proyecto con contribuciones o donaciones si lo desea.',
      },
    },
  }
  es.faq.sections.accounts.title = 'Cuentas y roles'
  es.faq.sections.accounts.description =
    'Entender la diferencia entre usuario, colaborador y administrador.'
  es.faq.sections.accounts.items.roles = {
    q: '¿Qué roles hay en Lexilingala?',
    a: {
      user: '• Usuario: puede consultar palabras, verbos y fichas públicas.',
      contributor:
        '• Colaborador: puede proponer nuevas palabras y verbos que validará un administrador.',
      admin:
        '• Administrador: gestiona las propuestas, aprueba o rechaza contenidos y supervisa la plataforma.',
    },
  }
  es.faq.sections.accounts.items.needAccount = {
    q: '¿Necesito una cuenta para usar Lexilingala?',
    a: 'Puede consultar el diccionario sin cuenta. Se necesita una cuenta para proponer nuevas palabras o verbos y seguir sus envíos.',
  }
  es.faq.sections.accounts.items.becomeContributor = {
    q: '¿Cómo convertirme en colaborador o colaboradora?',
    a: 'Cree una cuenta e indique su interés por contribuir. Un administrador podrá asignarle el rol de colaborador según las necesidades del proyecto.',
  }
  es.faq.sections.accounts.items.emailVerification = {
    q: '¿Por qué debo verificar mi correo electrónico?',
    a: 'La verificación de correo protege su cuenta y limita abusos. Se usa solo para autenticación y seguridad.',
  }
  patchLegends(es, {
    search: {
      legend: 'Datos en lingala',
      wordMeta: 'Lingala · Francés · Inglés · Fonética',
      verbMeta: 'Verbos en lingala · FR · EN · Fonética',
      lang: 'Lingala',
    },
  })
  fs.writeFileSync(p, JSON.stringify(es, null, 2) + '\n')
  console.log('OK es')
}

// EN hosting + page
{
  const p = path.join(dir, 'en.json')
  const en = JSON.parse(fs.readFileSync(p, 'utf8'))
  en.privacy.page = {
    eyebrow: 'Lexilingala · Data & privacy',
    title: 'Privacy policy',
    subtitle: 'How Lexilingala collects, uses, and protects your personal data.',
    metaHighlight: 'Lexilingala is hosted in Europe and complies with the GDPR.',
    primaryCta: 'Search the dictionary',
    secondaryCta: 'Contact us',
  }
  en.privacy.sections.hosting = {
    title: 'Website hosting',
    body: 'Lexilingala’s website and databases are hosted by Infomaniak Network SA, a provider based in Switzerland, in data centres on Swiss territory. Switzerland benefits from an adequacy decision of the European Commission, meaning it offers a level of personal-data protection considered equivalent to that of the European Union.\n\nInfomaniak provides the hardware infrastructure, backups, and part of the technical logs needed for the service to run securely.',
  }
  patchLegends(en, {
    search: {
      legend: 'Data in Lingala',
      wordMeta: 'Lingala · French · English · Phonetics',
      verbMeta: 'Lingala verbs · FR · EN · Phonetics',
      lang: 'Lingala',
    },
  })
  fs.writeFileSync(p, JSON.stringify(en, null, 2) + '\n')
  console.log('OK en')
}

console.log('done')
