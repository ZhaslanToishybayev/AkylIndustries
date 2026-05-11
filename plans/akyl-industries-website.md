# Blueprint: Akyl Industries — Corporate DefenseTech Website

**Objective:** Разработать корпоративный веб-портал Akyl Industries класса DefenseTech согласно ТЗ.
**Stack:** Next.js 15 · TypeScript · Tailwind CSS · Framer Motion · next-intl · MDX
**Design concept:** Defense-Tech Premium Minimalism (dark theme, graphite/black palette, electric blue accents)
**Languages:** Русский · Қазақша · English
**Mode:** Direct (no git remote — edit-in-place)

---

## Dependency Graph

```
Step 1 (Foundation)
  └─► Step 2 (Layout + i18n)
        ├─► Step 3a (Home)      ─┐
        └─► Step 3b (UI Kit)   ─┤ parallel
              └─► Step 4 (Capabilities / Systems / Programs)
                    └─► Step 5 (R&D Center) ← КЛЮЧЕВОЙ
                          ├─► Step 6a (Strategic Projects)  ─┐ parallel
                          └─► Step 6b (Mission Control)     ─┘
                                └─► Step 7 (Forms: Gov / Partners / Investors) ← parallel
                                      └─► Step 8 (Media + Secure Contact)
                                            └─► Step 9 (Lead Gen)
                                                  └─► Step 10 (Admin Panel)
                                                        └─► Step 11 (SEO + QA)
```

---

## Step 1 — Foundation: Git, Next.js, Design System

**Context:** Чистая директория `/home/zhaslan/akylindustries/`. Только ТЗ файлы.

**Tasks:**
- [ ] `git init` в `/home/zhaslan/akylindustries/`
- [ ] `npx create-next-app@latest akyl-web --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"` → работать в `akyl-web/`
- [ ] Установить зависимости: `framer-motion next-intl @next/mdx @mdx-js/react`
- [ ] Создать `tailwind.config.ts` с дизайн-системой:
  - Цвета: `defense-black` (#0a0a0a), `graphite` (#1a1a1a), `steel` (#2a2a2a), `military-gray` (#6b7280), `titanium` (#f5f5f5), `electric-blue` (#0ea5e9), `accent-blue` (#38bdf8)
  - Шрифты: `Space Grotesk` (заголовки) + `Inter` (тело)
  - Кастомные утилиты: `defense-grid`, `premium-shadow`, `glow-blue`
- [ ] Создать `src/lib/design-tokens.ts` — константы цветов, шрифтов, отступов
- [ ] Настроить `.gitignore`, `tsconfig.json` paths

**Verification:**
```bash
cd akyl-web && npm run build
```

**Exit criteria:** `npm run dev` запускается, открывается http://localhost:3000

---

## Step 2 — Layout, Navigation, i18n

**Context:** Next.js проект создан. Нужны общий layout, хедер, футер и мультиязычность.

**Tasks:**
- [ ] Настроить `next-intl`: создать `src/i18n/`, `messages/ru.json`, `messages/kz.json`, `messages/en.json`
- [ ] Создать `src/app/[locale]/layout.tsx` — корневой layout с locale
- [ ] Компонент `Header`:
  - Логотип Akyl Industries (SVG placeholder)
  - Навигация: Home / Capabilities / Programs / Systems / R&D / Projects / Contact
  - Переключатель языков (RU / KZ / EN)
  - Кнопка CTA: "Defense Inquiry"
  - Стекло-морфизм на скролле (`backdrop-blur`, `bg-defense-black/80`)
- [ ] Компонент `Footer`:
  - Логотип + слоган
  - Колонки ссылок
  - Copyright + legal
- [ ] `middleware.ts` для автоопределения локали
- [ ] Роуты: `/`, `/capabilities`, `/programs`, `/systems`, `/r-and-d`, `/projects`, `/mission-control`, `/government`, `/partnerships`, `/investors`, `/media`, `/contact`, `/admin`

**Verification:**
```bash
npm run build && npm run lint
```

**Exit criteria:** Навигация работает на всех трёх языках, layout отображается корректно.

---

## Step 3a — Home Page (parallel с 3b)

**Context:** Layout и i18n готовы. Создаём главную страницу — первое впечатление.

**Tasks:**

### Hero Section
- [ ] Полноэкранный hero с тёмным фоном
- [ ] Анимированный заголовок (Framer Motion): "Building the Future of Autonomous Defense"
- [ ] Подзаголовок: "AI • Swarm Systems • National Security • Autonomous Systems"
- [ ] 3 CTA кнопки: "Request Strategic Partnership" / "Discuss Defense Program" / "Government Relations Contact"
- [ ] Фоновый эффект: тонкая сетка / partial canvas noise / subtle particle field
- [ ] Версии на ru/kz/en через next-intl

### Trust Block
- [ ] 6 карточек компетенций (иконки + заголовок + описание)
- [ ] Анимация появления при скролле (Framer Motion `whileInView`)

### Core Systems Preview
- [ ] 8 карточек систем в grid-сетке
- [ ] Hover-эффект: electric blue border glow
- [ ] Ссылки на `/systems`

### Strategic Projects Preview
- [ ] 6 карточек проектов
- [ ] "Classified" badge на некоторых карточках (aesthetics)

### "Почему Akyl Industries"
- [ ] 6 преимуществ с иконками
- [ ] Счётчики (animated numbers): defense programs / R&D directions / strategic projects

**Exit criteria:** Главная страница визуально соответствует Defense-Tech Premium Minimalism концепции.

---

## Step 3b — Shared UI Component Library (parallel с 3a)

**Context:** Создаём переиспользуемые компоненты, которые понадобятся в шагах 4–10.

**Tasks:**
- [ ] `<SectionHeader>` — заголовок секции с электро-синей линией
- [ ] `<DefenseCard>` — карточка с тёмным фоном, border, hover glow
- [ ] `<CapabilityCard>` — карточка направления (иконка + title + description)
- [ ] `<PlatformCard>` — карточка платформы/системы с badge
- [ ] `<TRLBadge>` — индикатор Technology Readiness Level (1–9)
- [ ] `<ClassifiedBadge>` — декоративный "CLASSIFIED" / "RESTRICTED" тег
- [ ] `<StrategicForm>` — базовая форма с defense-стилем
- [ ] `<CTAButton>` — primary / secondary / ghost варианты
- [ ] `<AnimatedCounter>` — анимированные цифры
- [ ] `<PageHero>` — hero-баннер для внутренних страниц
- [ ] `<ScrollReveal>` — wrapper для Framer Motion whileInView анимаций

**Exit criteria:** Все компоненты в `src/components/ui/`, экспортируются из `index.ts`.

---

## Step 4 — Core Capabilities, Autonomous Systems, Defense Programs

**Context:** UI Kit готов. Создаём три раздела с насыщенным контентом.

**Tasks:**

### /capabilities — Core Capabilities
- [ ] 12 направлений из ТЗ (Aerial Systems, UGV, Swarm, Counter-UAV и др.)
- [ ] Каждое направление: capability description / mission objectives / architecture overview / applied technologies / operational scenarios
- [ ] Страницы-детали: `/capabilities/[slug]`
- [ ] Tech stack pills: ROS2, PX4, YOLOv8, ORB-SLAM3, DDS, WebRTC, FastAPI, PyTorch

### /systems — Autonomous Systems
- [ ] 8 платформ: FPV Drone AI / AI Tankette / Swarm Coordination / Counter-UAV / Mine Detection / Mission Core OS / Tactical Robotics / Digital Twin
- [ ] Карточки платформ: overview / mission capability / software architecture / AI stack / deployment model
- [ ] Страницы-детали: `/systems/[slug]`

### /programs — Defense Programs
- [ ] 8 программ: National Defense / Border Security / Critical Infrastructure / Tactical Robotics и др.
- [ ] Mission overview / operational value / defense use case / implementation model

**Exit criteria:** Три раздела с полным контентом, навигация работает, mobile-адаптивно.

---

## Step 5 — Defense R&D Center (КЛЮЧЕВОЙ МОДУЛЬ)

**Context:** Самый важный раздел по ТЗ. Должен передавать engineering depth и R&D credibility.

**Tasks:**
- [ ] `/r-and-d` — главная страница R&D Center
  - Visually сильный hero: "Defense R&D Center"
  - Tagline: "Proprietary Research. Classified Development. National-Scale Deployment."
- [ ] 9 направлений исследований:
  - AI Combat Systems
  - Autonomous Navigation (SLAM + battlefield routing)
  - Swarm Engine (distributed autonomy)
  - Tactical CV Systems (target recognition)
  - Distributed Intelligence
  - Defense Decision Systems (AI battlefield planning)
  - Battlefield Simulation (digital twin)
  - ISR + Sensor Fusion
  - UGV/UAV Hybrid Systems
- [ ] Для каждого: research description / prototype stage / TRL level / pilot readiness / deployment roadmap
- [ ] `<TRLBadge>` визуализация (TRL 1–9 прогресс-бар)
- [ ] `<PrototypeStatus>`: Research → Prototype → Pilot → Deployment
- [ ] Страницы-детали: `/r-and-d/[slug]`
- [ ] "CLASSIFIED RESEARCH" секция с декоративными редактированными блоками

**Exit criteria:** Все 9 направлений представлены, раздел производит впечатление серьёзной R&D организации.

---

## Step 6a — Strategic Projects (parallel с 6b)

**Tasks:**
- [ ] `/projects` — список проектов
- [ ] 7+ проектов: МО / КазИнж / AI Tankette / FPV AI / Mine Detection / Tactical Robotics / Mission Core
- [ ] Поля: mission objective / tactical challenge / proposed system / architecture / tech stack / deployment stages / strategic result
- [ ] `[REDACTED]` блоки для classified информации
- [ ] Фильтрация по типу программы
- [ ] Страницы-детали: `/projects/[slug]`

---

## Step 6b — Mission Control Platforms (parallel с 6a)

**Tasks:**
- [ ] `/mission-control` страница
- [ ] 5 платформ: Mission Planning / Tactical Coordination / Battlefield Decision Support / C2 Platforms / Defense Digital Twin
- [ ] Архитектурные диаграммы (SVG или CSS-based)

---

## Step 7 — Forms: Government, Partnerships, Investors (parallel)

**Tasks:**

### /government
- [ ] 4 формы: Defense Cooperation / Government Request / Ministry Partnership / Strategic Proposal
- [ ] Поля: Organization / Position / Program Type / Classification Level / Message

### /partnerships
- [ ] 4 формы: Defense Contractor Partnership / Industrial Alliance / Export Cooperation / Strategic Investor Contact

### /investors
- [ ] Investment request form + strategic growth content + NDA checkbox

**Exit criteria:** Все формы работают через Server Actions, валидация, defense-стиль.

---

## Step 8 — Media & Intelligence + Secure Contact Center

**Tasks:**

### /media
- [ ] MDX файлы в `content/media/`
- [ ] Категории: News / Publications / Research / Conferences / Expert Materials
- [ ] 3–5 демо-статей

### /contact
- [ ] Hero: "Secure Strategic Communications"
- [ ] 5 форм с visual "encrypted" индикатором
- [ ] Honeypot защита от спама

---

## Step 9 — Lead Generation System

**Tasks:**
- [ ] SQLite (или JSON) хранилище: `data/leads/`
- [ ] Server Actions → сохранение лидов
- [ ] Классификация: GOVERNMENT / DEFENSE-PARTNER / INVESTOR / INDUSTRIAL / GENERAL
- [ ] Приоритизация: HIGH / MEDIUM / LOW
- [ ] Email уведомления при HIGH-priority лиде (Nodemailer / Resend)

---

## Step 10 — Admin Panel (CMS)

**Tasks:**
- [ ] `/admin` — защищённый роут (NextAuth.js)
- [ ] Dashboard с счётчиками лидов
- [ ] CRUD: leads / projects / media / r-and-d
- [ ] Роли: ADMIN / EDITOR / VIEWER
- [ ] Audit log

---

## Step 11 — SEO, Performance, Final QA

**Tasks:**
- [ ] `generateMetadata()` для каждой страницы (ru/kz/en)
- [ ] `sitemap.ts`, `robots.ts`, OpenGraph images
- [ ] Structured data (JSON-LD): Organization, WebSite
- [ ] `hreflang` для мультиязычности
- [ ] Lighthouse: Performance ≥ 85, SEO ≥ 95
- [ ] Playwright QA: desktop + mobile (375px / 768px / 1440px)

**Final:**
```bash
npm run build && npm run lint && npx tsc --noEmit
```

---

## File Structure

```
akyl-web/
├── src/
│   ├── app/[locale]/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── capabilities/[slug]/
│   │   ├── systems/[slug]/
│   │   ├── programs/
│   │   ├── r-and-d/[slug]/
│   │   ├── projects/[slug]/
│   │   ├── mission-control/
│   │   ├── government/
│   │   ├── partnerships/
│   │   ├── investors/
│   │   ├── media/[slug]/
│   │   ├── contact/
│   │   └── admin/
│   ├── components/
│   │   ├── ui/          (Step 3b компоненты)
│   │   ├── layout/      (Header, Footer)
│   │   └── sections/    (секции страниц)
│   ├── lib/
│   │   ├── design-tokens.ts
│   │   ├── leads.ts
│   │   └── auth.ts
│   ├── i18n/
│   ├── actions/         (Server Actions)
│   └── content/         (MDX: media/, projects/, r-and-d/)
├── messages/
│   ├── ru.json
│   ├── kz.json
│   └── en.json
├── data/
│   └── leads/
├── public/assets/
├── plans/
│   └── akyl-industries-website.md
├── tailwind.config.ts
├── next.config.ts
└── tsconfig.json
```

---

## Design Tokens (из akylsolutions.kz)

```ts
colors: {
  // Фоны — тёплые тёмно-коричневые
  'deep':           '#080503',  // --deep: самый глубокий фон
  'bg':             '#120A04',  // --bg: основной фон
  'bg-soft':        '#1C0F07',  // --bg-soft / --paper
  'panel':          '#2D1A0A',  // --panel
  'paper-strong':   '#3D2410',  // --paper-strong

  // Текст
  'ink':            '#F0E8DC',  // --ink / --white: основной текст (тёплый кремовый)

  // Акценты — золото (primary)
  'signal':         '#E6C77A',  // --signal: основной акцент
  'signal-strong':  '#FFD700',  // --signal-strong / --acid
  'logo-yellow':    '#FFD214',  // --logo-yellow

  // Акценты — тил/циан (secondary)
  'tech':           '#48C7D9',  // --tech
  'tech-strong':    '#7EE7F2',  // --tech-strong

  // Утилиты
  'danger':         '#F87171',  // ошибки
  'logo-black':     '#050505',  // --logo-black
}

// Шрифты
fonts: {
  display: 'Unbounded',     // заголовки, акценты
  body:    'Commissioner',  // основной текст
}

// Радиусы
borderRadius: {
  ui:  '8px',
  lg:  '8px',
  xl:  '8px',
}
```

---

## Progress Tracker

| Step | Description | Status | Est. |
|------|-------------|--------|------|
| 1 | Foundation + Design System | ⬜ TODO | 30 мин |
| 2 | Layout + Navigation + i18n | ⬜ TODO | 45 мин |
| 3a | Home Page | ⬜ TODO | 60 мин |
| 3b | UI Component Library | ⬜ TODO | 45 мин |
| 4 | Capabilities + Systems + Programs | ⬜ TODO | 90 мин |
| 5 | Defense R&D Center | ⬜ TODO | 60 мин |
| 6a | Strategic Projects | ⬜ TODO | 45 мин |
| 6b | Mission Control Platforms | ⬜ TODO | 30 мин |
| 7 | Government + Partnerships + Investors | ⬜ TODO | 60 мин |
| 8 | Media + Secure Contact | ⬜ TODO | 45 мин |
| 9 | Lead Generation System | ⬜ TODO | 45 мин |
| 10 | Admin Panel | ⬜ TODO | 90 мин |
| 11 | SEO + Performance + QA | ⬜ TODO | 60 мин |

**Итого:** ~11 часов

---

*Blueprint создан: 2026-05-11*
*ТЗ: /home/zhaslan/akylindustries/ТЗ_Akyl_Industries_сайт.md*
