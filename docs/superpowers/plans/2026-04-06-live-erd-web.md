# Live ERD Web Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** live-erd 서비스를 소개하는 단일 페이지 랜딩 사이트를 구축한다.

**Architecture:** clix-web과 동일한 Astro + Tailwind CSS 스택으로 정적 사이트를 생성한다. 클라이언트 사이드 i18n(KO/EN 토글)을 `data-i18n` 어트리뷰트 패턴으로 구현하고, GitHub Actions로 GitHub Pages에 자동 배포한다.

**Tech Stack:** Astro 5, Tailwind CSS 3, TypeScript (strict), GitHub Pages, GitHub Actions

---

## 파일 구조

```
live-erd-web/
├── .github/workflows/deploy.yml      # GitHub Pages 자동 배포
├── public/
│   └── favicon.svg                   # 플레이스홀더 파비콘
├── src/
│   ├── config/
│   │   └── site.ts                   # SERVICE_URL 등 사이트 상수
│   ├── i18n/
│   │   ├── ko.ts                     # 한국어 번역 키-값
│   │   └── en.ts                     # 영어 번역 키-값
│   ├── layouts/
│   │   └── Layout.astro              # HTML 셸, 글로벌 CSS, i18n 스크립트
│   ├── components/
│   │   ├── Nav.astro                 # sticky 네비게이션, 언어 토글, CTA
│   │   ├── Hero.astro                # 풀뷰포트 Hero 섹션
│   │   ├── AppPreview.astro          # ERD 에디터 스크린샷 프레임
│   │   ├── Collaboration.astro       # 실시간 협업 전용 섹션
│   │   ├── FeatureGrid.astro         # 6개 기능 카드 그리드
│   │   ├── CTA.astro                 # 서비스 진입 CTA 섹션
│   │   └── Footer.astro              # 푸터
│   └── pages/
│       └── index.astro               # 페이지 조합
├── astro.config.ts
├── tailwind.config.mjs
├── tsconfig.json
└── package.json
```

---

### Task 1: 프로젝트 스캐폴드

**Files:**
- Create: `package.json`
- Create: `astro.config.ts`
- Create: `tailwind.config.mjs`
- Create: `tsconfig.json`
- Create: `.gitignore`
- Create: `public/favicon.svg`

- [ ] **Step 1: package.json 작성**

```json
{
  "name": "live-erd-web",
  "type": "module",
  "version": "0.0.1",
  "engines": {
    "node": ">=22.12.0"
  },
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "astro": "astro"
  },
  "dependencies": {
    "astro": "^5.18.1"
  },
  "devDependencies": {
    "@astrojs/tailwind": "^6.0.2",
    "tailwindcss": "^3.4.19"
  }
}
```

- [ ] **Step 2: astro.config.ts 작성**

```typescript
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  output: 'static',
  site: 'https://live-erd.leejunhyung.com',
});
```

- [ ] **Step 3: tailwind.config.mjs 작성**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#0a0e1a',
          secondary: '#0d1117',
          dark: '#080c14',
          darkest: '#06080f',
        },
        blue: {
          accent: '#0ea5e9',
          deep: '#1d4ed8',
          muted: '#3b82f6',
          dim: '#1e40af',
        },
        text: {
          primary: '#f8fafc',
          secondary: '#94a3b8',
          muted: '#64748b',
          dim: '#475569',
          darkest: '#334155',
        },
      },
    },
  },
  plugins: [],
};
```

- [ ] **Step 4: tsconfig.json 작성**

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}
```

- [ ] **Step 5: .gitignore 작성**

```
dist/
node_modules/
.env
.env.*
!.env.example
.DS_Store
.astro/
.superpowers/
```

- [ ] **Step 6: public/favicon.svg 작성 (플레이스홀더)**

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <rect width="32" height="32" rx="8" fill="#0a0e1a"/>
  <rect x="6" y="10" width="8" height="6" rx="1" fill="none" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="18" y="10" width="8" height="6" rx="1" fill="none" stroke="#0ea5e9" stroke-width="1.5"/>
  <rect x="10" y="20" width="12" height="6" rx="1" fill="none" stroke="#3b82f6" stroke-width="1.5"/>
  <line x1="10" y1="16" x2="16" y2="20" stroke="#94a3b8" stroke-width="1"/>
  <line x1="22" y1="16" x2="16" y2="20" stroke="#94a3b8" stroke-width="1"/>
</svg>
```

- [ ] **Step 7: 의존성 설치**

```bash
npm install
```

Expected: `node_modules/` 생성, `package-lock.json` 생성

- [ ] **Step 8: Commit**

```bash
git add package.json astro.config.ts tailwind.config.mjs tsconfig.json .gitignore public/favicon.svg
git commit -m "chore: scaffold Astro + Tailwind project"
```

---

### Task 2: 사이트 상수 & i18n

**Files:**
- Create: `src/config/site.ts`
- Create: `src/i18n/ko.ts`
- Create: `src/i18n/en.ts`

- [ ] **Step 1: src/config/site.ts 작성**

```typescript
export const SERVICE_URL = 'https://live-erd.leejunhyung.com';
export const CONTACT_EMAIL = 'junhyung.lee@genesisnest.com';
```

- [ ] **Step 2: src/i18n/ko.ts 작성**

```typescript
export const ko = {
  nav: {
    cta: '시작하기',
  },
  hero: {
    badge: '실시간 협업 ERD 도구 · 무료',
    headline1: '팀과 함께',
    headline2: '설계하는 데이터베이스',
    sub: '여러 사람이 동시에 ERD를 편집하고, 변경 사항이 즉시 반영됩니다',
    cta: '무료로 시작하기',
    dbBadges: 'PostgreSQL · MySQL · MariaDB · Oracle',
  },
  preview: {
    label: 'ERD 에디터',
    title: '직관적인 ERD 편집기',
    sub: '테이블, 컬럼, 관계선을 시각적으로 설계하세요',
    placeholder: '실제 스크린샷으로 교체 예정',
  },
  collab: {
    label: 'Real-Time Collaboration',
    title1: '충돌 없는',
    title2: '실시간 동시 편집',
    sub: 'CRDT 기반으로 여러 명이 동시에 편집해도 충돌이 발생하지 않습니다',
    feat1: '실시간 커서 위치 공유',
    feat2: '접속 중인 팀원 표시',
    feat3: 'Undo / Redo 지원',
    feat4: 'CRDT 기반 충돌 없는 편집',
    mockupLabel: '협업 목업 (실제 스크린샷으로 교체)',
  },
  features: {
    label: 'Features',
    title: '강력한 ERD 편집 도구',
    sub: '데이터베이스 설계에 필요한 모든 기능을 제공합니다',
    erd: {
      title: 'ERD 편집기',
      desc: '테이블·컬럼·관계선을 시각적으로 편집. 1:1, 1:N, N:M 관계 지원',
    },
    sql: {
      title: 'SQL Import / Export',
      desc: 'SQL DDL로 ERD를 자동 생성하거나, 현재 ERD를 SQL로 내보냅니다',
    },
    version: {
      title: '버전 관리',
      desc: '수동·자동 스냅샷 생성 및 복원으로 ERD 변경 이력을 관리',
    },
    comment: {
      title: '댓글 & 멘션',
      desc: '테이블·컬럼·관계선 단위로 댓글을 달고 팀원을 멘션',
    },
    permission: {
      title: '권한 관리',
      desc: 'OWNER / ADMIN / EDITOR / VIEWER 역할로 세밀한 접근 제어',
    },
    db: {
      title: '다중 DB 지원',
      desc: 'PostgreSQL, MySQL, MariaDB, Oracle 문법에 맞는 ERD 작성',
    },
  },
  cta: {
    title: '지금 무료로 시작하세요',
    sub: '회원가입 후 바로 팀을 초대할 수 있습니다',
    button: '무료로 시작하기',
  },
  footer: {
    copyright: '© 2026 Live ERD',
  },
};
```

- [ ] **Step 3: src/i18n/en.ts 작성**

```typescript
export const en = {
  nav: {
    cta: 'Get Started',
  },
  hero: {
    badge: 'Real-time collaborative ERD tool · Free',
    headline1: 'Database design,',
    headline2: 'together in real time.',
    sub: 'Collaborate on your database schema in real time. No conflicts, no waiting.',
    cta: 'Start for free',
    dbBadges: 'PostgreSQL · MySQL · MariaDB · Oracle',
  },
  preview: {
    label: 'ERD Editor',
    title: 'Intuitive ERD Editor',
    sub: 'Design tables, columns, and relationships visually',
    placeholder: 'Screenshot coming soon',
  },
  collab: {
    label: 'Real-Time Collaboration',
    title1: 'Real-time editing.',
    title2: 'Zero conflicts.',
    sub: 'CRDT-based sync means multiple teammates can edit at the same time without conflicts.',
    feat1: 'Live cursor sharing',
    feat2: 'See who\'s online',
    feat3: 'Undo / Redo support',
    feat4: 'CRDT-based conflict-free editing',
    mockupLabel: 'Collaboration mockup (screenshot coming soon)',
  },
  features: {
    label: 'Features',
    title: 'Everything for database design',
    sub: 'All the tools your team needs to design and collaborate on database schemas',
    erd: {
      title: 'ERD Editor',
      desc: 'Visually design tables, columns, and relationships. 1:1, 1:N, N:M support.',
    },
    sql: {
      title: 'SQL Import / Export',
      desc: 'Generate ERD from SQL DDL, or export your schema as SQL. PostgreSQL & MySQL.',
    },
    version: {
      title: 'Version Control',
      desc: 'Create manual or automatic snapshots and restore your ERD history at any time.',
    },
    comment: {
      title: 'Comments & Mentions',
      desc: 'Leave comments on tables, columns, and relationships. Mention teammates.',
    },
    permission: {
      title: 'Permission Control',
      desc: 'Fine-grained access control with OWNER / ADMIN / EDITOR / VIEWER roles.',
    },
    db: {
      title: 'Multi-DB Support',
      desc: 'Design ERDs tailored to PostgreSQL, MySQL, MariaDB, or Oracle syntax.',
    },
  },
  cta: {
    title: 'Start designing for free.',
    sub: 'Sign up and invite your team instantly.',
    button: 'Start for free',
  },
  footer: {
    copyright: '© 2026 Live ERD',
  },
};
```

- [ ] **Step 4: Commit**

```bash
git add src/config/site.ts src/i18n/ko.ts src/i18n/en.ts
git commit -m "feat: add site config and i18n translations"
```

---

### Task 3: Layout.astro

**Files:**
- Create: `src/layouts/Layout.astro`

- [ ] **Step 1: src/layouts/Layout.astro 작성**

```astro
---
interface Props {
  titleEn?: string;
  titleKo?: string;
  descriptionEn?: string;
  descriptionKo?: string;
}

const {
  titleEn = 'Live ERD — Real-time collaborative database design tool',
  titleKo = 'Live ERD — 실시간 협업 데이터베이스 설계 도구',
  descriptionEn = 'Collaborate on your database schema in real time. No conflicts, no waiting.',
  descriptionKo = '여러 사람이 동시에 ERD를 편집하고, 변경 사항이 즉시 반영됩니다.',
} = Astro.props;
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content={descriptionEn} />
    <title>{titleEn}</title>
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body
    class="bg-bg-primary text-text-primary font-sans antialiased"
    data-title-en={titleEn}
    data-title-ko={titleKo}
    data-description-en={descriptionEn}
    data-description-ko={descriptionKo}
  >
    <slot />

    <script>
      import { ko } from '../i18n/ko';
      import { en } from '../i18n/en';

      type Lang = 'ko' | 'en';

      function detectLang(): Lang {
        const saved = localStorage.getItem('live-erd-lang') as Lang | null;
        if (saved === 'ko' || saved === 'en') return saved;
        return navigator.language.startsWith('ko') ? 'ko' : 'en';
      }

      function applyLang(lang: Lang) {
        const t = lang === 'ko' ? ko : en;
        document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
          const key = el.dataset.i18n!;
          const value = key.split('.').reduce((obj: any, k) => obj?.[k], t);
          if (typeof value === 'string') el.textContent = value;
        });
        document.documentElement.lang = lang;
        localStorage.setItem('live-erd-lang', lang);
        const body = document.body;
        const title = body.dataset[lang === 'ko' ? 'titleKo' : 'titleEn'];
        const description = body.dataset[lang === 'ko' ? 'descriptionKo' : 'descriptionEn'];
        if (title) document.title = title;
        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta && description) descMeta.setAttribute('content', description);
        updateLangToggle(lang);
      }

      function updateLangToggle(lang: Lang) {
        document.querySelectorAll<HTMLElement>('[data-lang-toggle-label]').forEach((label) => {
          label.textContent = lang === 'ko' ? '한국어' : 'English';
        });
        document.querySelectorAll<HTMLElement>('[data-lang-toggle]').forEach((toggle) => {
          toggle.setAttribute('aria-label', lang === 'ko' ? 'Switch language to English' : 'Switch language to Korean');
        });
      }

      function setMobileMenuOpen(open: boolean) {
        const toggle = document.getElementById('mobile-menu-toggle');
        const panel = document.getElementById('mobile-menu-panel');
        const iconHamburger = document.getElementById('menu-icon-hamburger');
        const iconX = document.getElementById('menu-icon-x');
        if (!toggle || !panel) return;
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        panel.setAttribute('aria-hidden', open ? 'false' : 'true');
        panel.classList.toggle('is-open', open);
        document.body.style.overflow = open ? 'hidden' : '';
        iconHamburger?.classList.toggle('hidden', open);
        iconX?.classList.toggle('hidden', !open);
      }

      function initMobileMenu() {
        const toggle = document.getElementById('mobile-menu-toggle');
        const panel = document.getElementById('mobile-menu-panel');
        if (!toggle || !panel) return;
        setMobileMenuOpen(false);
        toggle.addEventListener('click', () => {
          const expanded = toggle.getAttribute('aria-expanded') === 'true';
          setMobileMenuOpen(!expanded);
        });
        panel.querySelectorAll<HTMLElement>('[data-mobile-menu-close]').forEach((el) => {
          el.addEventListener('click', () => setMobileMenuOpen(false));
        });
        window.addEventListener('resize', () => {
          if (window.innerWidth >= 768) setMobileMenuOpen(false);
        });
      }

      const currentLang = detectLang();
      applyLang(currentLang);
      initMobileMenu();

      document.querySelectorAll<HTMLElement>('[data-lang-toggle]').forEach((toggle) => {
        toggle.addEventListener('click', () => {
          const next: Lang = (localStorage.getItem('live-erd-lang') as Lang) === 'ko' ? 'en' : 'ko';
          applyLang(next);
        });
      });
    </script>
  </body>
</html>

<style is:global>
  :root {
    --font-body: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    --font-brand: 'Space Grotesk', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    --surface-base: #050914;
    --surface-page: #07101d;
    --surface-panel: rgba(255, 255, 255, 0.035);
    --surface-panel-strong: rgba(255, 255, 255, 0.055);
    --border-soft: rgba(108, 148, 255, 0.14);
    --border-strong: rgba(108, 148, 255, 0.24);
    --text-strong: rgba(248, 250, 252, 0.98);
    --text-body: rgba(226, 232, 240, 0.9);
    --text-soft: rgba(198, 210, 227, 0.78);
    --text-faint: rgba(128, 145, 170, 0.84);
    --accent-blue: #6bb8ff;
    --accent-cyan: #87e8ff;
    --accent-line: rgba(107, 184, 255, 0.36);
    --accent-glow: rgba(39, 110, 255, 0.18);
    --section-px: clamp(1rem, 2.8vw, 4rem);
    --section-py: clamp(4rem, 8vw, 6rem);
    --content-max: 72rem;
    --copy-max: 42rem;
    --title-fluid-lg: clamp(2rem, 5vw, 3.5rem);
    --title-fluid-md: clamp(1.875rem, 4vw, 3rem);
  }
  body {
    min-height: 100vh;
    background:
      radial-gradient(circle at top right, rgba(31, 88, 255, 0.14), transparent 22%),
      radial-gradient(circle at top left, rgba(64, 224, 255, 0.07), transparent 18%),
      linear-gradient(180deg, var(--surface-base) 0%, var(--surface-page) 52%, #07101b 100%);
    color: var(--text-strong);
    font-family: var(--font-body);
  }
  a, button { -webkit-tap-highlight-color: transparent; }
  .brand-mark {
    font-family: var(--font-brand);
    font-weight: 700;
    letter-spacing: 0.16em;
    color: var(--text-strong);
  }
  .section-shell {
    padding-inline: var(--section-px);
    padding-block: var(--section-py);
  }
  .section-inner {
    width: min(100%, var(--content-max));
    margin-inline: auto;
  }
  .section-kicker {
    display: inline-block;
    margin-bottom: 0.75rem;
    border-radius: 999px;
    border: 1px solid var(--border-strong);
    background: rgba(74, 127, 255, 0.08);
    padding: 0.125rem 0.625rem;
    color: var(--accent-cyan);
    font-size: 0.625rem;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
  }
  .section-title {
    font-family: var(--font-brand);
    font-size: var(--title-fluid-md);
    font-weight: 700;
    line-height: 1.06;
    letter-spacing: -0.04em;
    color: var(--text-strong);
  }
  .section-copy {
    width: min(100%, var(--copy-max));
    margin-inline: auto;
    font-size: clamp(0.95rem, 1.5vw, 1.0625rem);
    line-height: 1.7;
    color: var(--text-soft);
  }
  .hero-title {
    max-width: min(100%, 18rem);
    margin-inline: auto;
    font-family: var(--font-brand);
    font-size: clamp(2.35rem, 8.8vw, 6rem);
    font-weight: 700;
    line-height: 0.96;
    letter-spacing: -0.06em;
    text-wrap: balance;
    color: var(--text-strong);
  }
  .hero-copy {
    width: min(100%, 34rem);
    margin-inline: auto;
    font-size: clamp(1rem, 3.9vw, 1.125rem);
    line-height: 1.65;
    color: var(--text-soft);
    text-wrap: pretty;
  }
  .panel-card {
    border-radius: 1.25rem;
    border: 1px solid var(--border-soft);
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.045), rgba(255, 255, 255, 0.02));
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
  }
  .grad-text {
    background: linear-gradient(158deg, #fbfdff 22%, #b6ddff 68%, #82f3ff 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .btn-primary {
    background: linear-gradient(135deg, #2156e8, #16afe8);
    box-shadow: 0 10px 32px rgba(22, 175, 232, 0.26);
    transition: box-shadow 150ms, transform 150ms;
  }
  .btn-primary:hover {
    box-shadow: 0 14px 42px rgba(22, 175, 232, 0.38);
    transform: translateY(-1px);
  }
  .card-top-line::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(59,130,246,0.4), transparent);
  }
  #mobile-menu-panel {
    transform: translateX(100%);
    transition: transform 320ms cubic-bezier(0.33, 1, 0.68, 1);
  }
  #mobile-menu-panel.is-open {
    transform: translateX(0);
  }
  @media (min-width: 640px) {
    .hero-title { max-width: min(100%, 30rem); }
  }
  @media (min-width: 1024px) {
    .hero-title { max-width: min(100%, 56rem); }
  }
</style>
```

- [ ] **Step 2: Commit**

```bash
git add src/layouts/Layout.astro
git commit -m "feat: add Layout with global CSS and i18n script"
```

---

### Task 4: Nav 컴포넌트

**Files:**
- Create: `src/components/Nav.astro`

- [ ] **Step 1: src/components/Nav.astro 작성**

```astro
---
import { en } from '../i18n/en';
import { SERVICE_URL } from '../config/site';
---

<nav
  class="sticky top-0 z-50 px-4 py-3 sm:px-6 md:px-10 lg:px-16
         border-b border-white/[0.07] bg-[#07101b]/82 backdrop-blur-2xl"
>
  <div class="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 md:gap-6">
    <!-- Wordmark -->
    <a href="/" class="flex items-center gap-2.5 no-underline sm:gap-3">
      <span class="brand-mark text-base sm:text-lg md:text-xl md:tracking-[0.22em]">
        LIVE ERD
      </span>
    </a>

    <!-- Mobile menu button -->
    <button
      id="mobile-menu-toggle"
      type="button"
      class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08]
             bg-white/[0.035] text-white/96 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]
             transition-colors hover:border-white/18 hover:bg-white/[0.06] hover:text-white md:hidden"
      aria-label="Open navigation"
      aria-expanded="false"
      aria-controls="mobile-menu-panel"
    >
      <svg id="menu-icon-hamburger" viewBox="0 0 24 24" fill="none" stroke="currentColor"
           stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true">
        <path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>
      </svg>
      <svg id="menu-icon-x" viewBox="0 0 24 24" fill="none" stroke="currentColor"
           stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5 hidden" aria-hidden="true">
        <path d="M6 6 18 18"/><path d="M18 6 6 18"/>
      </svg>
    </button>

    <!-- Desktop utilities -->
    <div class="ml-auto hidden items-center gap-2 sm:gap-3 md:flex">
      <button
        data-lang-toggle
        type="button"
        class="group inline-flex h-8 items-center gap-1.5 rounded-full border border-white/[0.08]
               bg-white/[0.03] px-2.5 text-[11px] font-semibold text-white/90
               shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] cursor-pointer
               transition-all duration-150 hover:border-white/[0.16] hover:bg-white/[0.05]
               hover:text-white active:scale-[0.98] sm:h-9 sm:gap-2 sm:px-3 sm:text-[12px]"
        aria-label="Toggle language"
      >
        <span
          class="flex h-5 w-5 items-center justify-center rounded-full border border-white/[0.06]
                 bg-[#13213b] text-[#a8dcff] transition-colors group-hover:bg-[#162846]"
          aria-hidden="true"
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"
               stroke-linecap="round" stroke-linejoin="round" class="h-3.5 w-3.5">
            <path d="M3 5.25h10"/><path d="M9.5 2.75L13 5.25 9.5 7.75"/>
            <path d="M13 10.75H3"/><path d="M6.5 8.25L3 10.75l3.5 2.5"/>
          </svg>
        </span>
        <span data-lang-toggle-label class="tracking-[0.01em]">English</span>
        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5"
             stroke-linecap="round" stroke-linejoin="round"
             class="h-3 w-3 opacity-70 transition-transform group-hover:translate-x-[1px]" aria-hidden="true">
          <path d="M4 2.5 8 6 4 9.5"/>
        </svg>
      </button>

      <a
        href={SERVICE_URL}
        target="_blank"
        rel="noopener noreferrer"
        class="btn-primary inline-flex h-8 items-center rounded-lg px-3 text-[11px] font-semibold
               text-white sm:h-9 sm:px-3.5 sm:text-sm"
        data-i18n="nav.cta"
      >
        {en.nav.cta}
      </a>
    </div>
  </div>
</nav>

<!-- Full-screen mobile menu panel -->
<div
  id="mobile-menu-panel"
  class="fixed inset-0 z-[60] flex flex-col bg-[#060b14]/94 backdrop-blur-2xl md:hidden"
  aria-hidden="true"
>
  <div class="flex shrink-0 items-center justify-between border-b border-white/[0.08] px-4 py-3 sm:px-6">
    <a href="/" class="brand-mark text-base no-underline sm:text-lg" data-mobile-menu-close>
      LIVE ERD
    </a>
    <button
      data-mobile-menu-close
      type="button"
      class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08]
             bg-white/[0.03] text-white/96 transition-colors hover:border-white/[0.18] hover:bg-white/[0.06]"
      aria-label="Close menu"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
           stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true">
        <path d="M6 6 18 18"/><path d="M18 6 6 18"/>
      </svg>
    </button>
  </div>

  <div class="shrink-0 border-t border-white/[0.06] px-4 pb-8 pt-4 sm:px-6 mt-auto">
    <div class="grid grid-cols-2 gap-3">
      <button
        data-lang-toggle
        type="button"
        class="inline-flex h-12 items-center justify-center rounded-2xl border border-white/[0.12]
               bg-white/[0.03] text-sm font-semibold text-white transition-colors
               hover:border-white/[0.18] hover:bg-white/[0.05]"
        aria-label="Toggle language"
      >
        <span data-lang-toggle-label>English</span>
      </button>
      <a
        href={SERVICE_URL}
        target="_blank"
        rel="noopener noreferrer"
        class="btn-primary inline-flex h-12 items-center justify-center rounded-2xl
               text-sm font-semibold text-white"
        data-i18n="nav.cta"
      >
        {en.nav.cta}
      </a>
    </div>
  </div>
</div>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Nav.astro
git commit -m "feat: add Nav component with lang toggle and service CTA"
```

---

### Task 5: Hero 컴포넌트 + index.astro 기본 뼈대

**Files:**
- Create: `src/components/Hero.astro`
- Create: `src/pages/index.astro`

- [ ] **Step 1: src/components/Hero.astro 작성**

```astro
---
import { en } from '../i18n/en';
import { SERVICE_URL } from '../config/site';
---

<section
  class="relative flex min-h-[calc(100svh-108px)] flex-col items-center justify-center
         overflow-hidden px-4 pb-16 pt-16 text-center sm:px-6 sm:pb-20 sm:pt-20
         md:min-h-[calc(100svh-86px)] md:px-8 md:pt-24"
  style="background: radial-gradient(ellipse 90% 65% at 50% -10%, rgba(30,64,175,0.4) 0%, transparent 65%), radial-gradient(ellipse 40% 30% at 85% 90%, rgba(14,165,233,0.1) 0%, transparent 50%), #0a0e1a;"
>
  <!-- Badge -->
  <div
    class="mb-8 inline-flex items-center gap-2 rounded-full border border-white/[0.12]
           bg-white/[0.04] px-3.5 py-1.5 sm:mb-10"
  >
    <span class="h-1.5 w-1.5 rounded-full bg-blue-accent" aria-hidden="true"></span>
    <span class="text-[11px] font-semibold text-white/80 sm:text-xs" data-i18n="hero.badge">
      {en.hero.badge}
    </span>
  </div>

  <!-- Headline -->
  <h1 class="hero-title mb-6">
    <span class="grad-text block" data-i18n="hero.headline1">{en.hero.headline1}</span>
    <span class="grad-text block" data-i18n="hero.headline2">{en.hero.headline2}</span>
  </h1>

  <!-- Sub -->
  <p class="hero-copy mb-10 px-1 md:mb-12" data-i18n="hero.sub">
    {en.hero.sub}
  </p>

  <!-- DB Badges -->
  <div class="mb-10 flex flex-wrap justify-center gap-2 md:mb-12">
    {['PostgreSQL', 'MySQL', 'MariaDB', 'Oracle'].map((db) => (
      <div
        class="flex items-center rounded-lg border border-white/[0.08] bg-white/[0.03]
               px-3 py-1.5 text-xs text-white/72 sm:px-3.5"
      >
        {db}
      </div>
    ))}
  </div>

  <!-- CTA -->
  <a
    href={SERVICE_URL}
    target="_blank"
    rel="noopener noreferrer"
    class="btn-primary inline-flex items-center gap-2 text-white
           mb-5 rounded-xl px-7 py-3.5 text-sm font-bold
           sm:px-9 sm:py-4 sm:text-base"
    data-i18n="hero.cta"
  >
    {en.hero.cta}
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"
         stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4 shrink-0" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5"/>
    </svg>
  </a>
</section>
```

- [ ] **Step 2: src/pages/index.astro 작성 (뼈대 — 완성된 컴포넌트만 임포트)**

```astro
---
import Layout from '../layouts/Layout.astro';
import Nav from '../components/Nav.astro';
import Hero from '../components/Hero.astro';
---

<Layout>
  <Nav />
  <main>
    <Hero />
  </main>
</Layout>
```

- [ ] **Step 3: 개발 서버로 빌드 확인**

```bash
npm run dev
```

Expected: `http://localhost:4321` 접속 시 Nav + Hero 섹션이 표시됨. 언어 토글 클릭 시 텍스트가 한국어 ↔ 영어 전환됨.

- [ ] **Step 4: Commit**

```bash
git add src/components/Hero.astro src/pages/index.astro
git commit -m "feat: add Hero component and index page scaffold"
```

---

### Task 6: AppPreview 컴포넌트

**Files:**
- Create: `src/components/AppPreview.astro`
- Modify: `src/pages/index.astro`

- [ ] **Step 1: src/components/AppPreview.astro 작성**

```astro
---
import { en } from '../i18n/en';
---

<section
  class="border-t border-white/[0.04] bg-bg-primary px-4 py-16 text-center sm:px-6 sm:py-20 md:px-10 md:py-24 lg:px-16"
>
  <span
    class="section-kicker mb-3"
    data-i18n="preview.label"
  >{en.preview.label}</span>
  <h2 class="mb-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
    <span class="grad-text" data-i18n="preview.title">{en.preview.title}</span>
  </h2>
  <p class="mx-auto mb-8 max-w-2xl text-sm text-white/72 sm:mb-10" data-i18n="preview.sub">
    {en.preview.sub}
  </p>

  <!-- Browser frame -->
  <div
    class="mx-auto max-w-4xl overflow-hidden rounded-2xl"
    style="background: #0d1320; border: 1px solid rgba(59,130,246,0.18); box-shadow: 0 0 100px rgba(14,165,233,0.1), 0 60px 100px rgba(0,0,0,0.5);"
  >
    <!-- Browser chrome -->
    <div
      class="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-2.5"
    >
      <span class="h-3 w-3 rounded-full bg-[#ff5f56]" aria-hidden="true"></span>
      <span class="h-3 w-3 rounded-full bg-[#ffbd2e]" aria-hidden="true"></span>
      <span class="h-3 w-3 rounded-full bg-[#27c93f]" aria-hidden="true"></span>
      <div
        class="mx-3 flex-1 rounded border border-white/[0.06] bg-white/[0.03] px-3 py-1
               text-left text-[10px] text-white/40"
      >
        live-erd.leejunhyung.com
      </div>
    </div>
    <!-- Screenshot placeholder -->
    <div
      class="flex aspect-video items-center justify-center bg-[#080d18]"
      aria-label="ERD editor screenshot placeholder"
    >
      <!-- ERD 스크린샷 placeholder SVG -->
      <svg viewBox="0 0 480 270" class="w-full h-full opacity-30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Table 1 -->
        <rect x="40" y="60" width="120" height="90" rx="6" stroke="#3b82f6" stroke-width="1.5" fill="rgba(59,130,246,0.06)"/>
        <rect x="40" y="60" width="120" height="24" rx="6" fill="rgba(59,130,246,0.15)"/>
        <text x="100" y="77" fill="#93c5fd" font-size="10" text-anchor="middle" font-family="monospace">users</text>
        <line x1="40" y1="84" x2="160" y2="84" stroke="#3b82f6" stroke-width="0.5"/>
        <text x="52" y="100" fill="#6b7280" font-size="8" font-family="monospace">id (PK)</text>
        <text x="52" y="113" fill="#6b7280" font-size="8" font-family="monospace">name</text>
        <text x="52" y="126" fill="#6b7280" font-size="8" font-family="monospace">email</text>
        <text x="52" y="139" fill="#6b7280" font-size="8" font-family="monospace">created_at</text>
        <!-- Table 2 -->
        <rect x="200" y="40" width="130" height="100" rx="6" stroke="#3b82f6" stroke-width="1.5" fill="rgba(59,130,246,0.06)"/>
        <rect x="200" y="40" width="130" height="24" rx="6" fill="rgba(59,130,246,0.15)"/>
        <text x="265" y="57" fill="#93c5fd" font-size="10" text-anchor="middle" font-family="monospace">projects</text>
        <line x1="200" y1="64" x2="330" y2="64" stroke="#3b82f6" stroke-width="0.5"/>
        <text x="212" y="80" fill="#6b7280" font-size="8" font-family="monospace">id (PK)</text>
        <text x="212" y="93" fill="#6b7280" font-size="8" font-family="monospace">name</text>
        <text x="212" y="106" fill="#6b7280" font-size="8" font-family="monospace">owner_id (FK)</text>
        <text x="212" y="119" fill="#6b7280" font-size="8" font-family="monospace">created_at</text>
        <!-- Table 3 -->
        <rect x="200" y="170" width="130" height="80" rx="6" stroke="#0ea5e9" stroke-width="1.5" fill="rgba(14,165,233,0.06)"/>
        <rect x="200" y="170" width="130" height="24" rx="6" fill="rgba(14,165,233,0.15)"/>
        <text x="265" y="187" fill="#67e8f9" font-size="10" text-anchor="middle" font-family="monospace">diagrams</text>
        <line x1="200" y1="194" x2="330" y2="194" stroke="#0ea5e9" stroke-width="0.5"/>
        <text x="212" y="210" fill="#6b7280" font-size="8" font-family="monospace">id (PK)</text>
        <text x="212" y="223" fill="#6b7280" font-size="8" font-family="monospace">project_id (FK)</text>
        <text x="212" y="236" fill="#6b7280" font-size="8" font-family="monospace">name</text>
        <!-- Relation lines -->
        <path d="M160 105 L200 90" stroke="#60a5fa" stroke-width="1" stroke-dasharray="4 2"/>
        <path d="M265 140 L265 170" stroke="#60a5fa" stroke-width="1" stroke-dasharray="4 2"/>
        <!-- Multiple cursors (real-time collaboration indicator) -->
        <circle cx="240" cy="100" r="4" fill="#f97316" opacity="0.8"/>
        <circle cx="270" cy="185" r="4" fill="#8b5cf6" opacity="0.8"/>
        <circle cx="100" cy="120" r="4" fill="#22c55e" opacity="0.8"/>
      </svg>
    </div>
  </div>

  <p class="mt-5 text-sm text-white/50 sm:mt-6" data-i18n="preview.placeholder">
    {en.preview.placeholder}
  </p>
</section>
```

- [ ] **Step 2: index.astro에 AppPreview 추가**

```astro
---
import Layout from '../layouts/Layout.astro';
import Nav from '../components/Nav.astro';
import Hero from '../components/Hero.astro';
import AppPreview from '../components/AppPreview.astro';
---

<Layout>
  <Nav />
  <main>
    <Hero />
    <AppPreview />
  </main>
</Layout>
```

- [ ] **Step 3: 개발 서버로 확인**

```bash
npm run dev
```

Expected: AppPreview 섹션에 브라우저 프레임 + ERD 플레이스홀더 SVG가 보임.

- [ ] **Step 4: Commit**

```bash
git add src/components/AppPreview.astro src/pages/index.astro
git commit -m "feat: add AppPreview component with browser frame and ERD placeholder"
```

---

### Task 7: Collaboration 컴포넌트

**Files:**
- Create: `src/components/Collaboration.astro`
- Modify: `src/pages/index.astro`

- [ ] **Step 1: src/components/Collaboration.astro 작성**

```astro
---
import { en } from '../i18n/en';
---

<section class="section-shell border-t border-white/[0.04]"
  style="background: radial-gradient(ellipse 60% 50% at 50% 0%, rgba(29,78,216,0.15) 0%, transparent 70%);">
  <div class="section-inner">
    <!-- Header -->
    <div class="mb-12 text-center md:mb-16">
      <span class="section-kicker" data-i18n="collab.label">{en.collab.label}</span>
      <h2 class="section-title mt-3">
        <span class="grad-text block" data-i18n="collab.title1">{en.collab.title1}</span>
        <span class="grad-text block" data-i18n="collab.title2">{en.collab.title2}</span>
      </h2>
      <p class="section-copy mt-4" data-i18n="collab.sub">{en.collab.sub}</p>
    </div>

    <!-- Two-column layout -->
    <div class="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
      <!-- Left: Feature list -->
      <div>
        <ul class="space-y-5">
          {[
            { key: 'collab.feat1', text: en.collab.feat1, icon: '⟳' },
            { key: 'collab.feat2', text: en.collab.feat2, icon: '●' },
            { key: 'collab.feat3', text: en.collab.feat3, icon: '↩' },
            { key: 'collab.feat4', text: en.collab.feat4, icon: '⊕' },
          ].map(({ key, text, icon }) => (
            <li class="flex items-start gap-4">
              <span
                class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full
                       border border-white/[0.1] bg-white/[0.04] text-blue-accent text-sm"
                aria-hidden="true"
              >{icon}</span>
              <span class="text-base text-white/80 leading-relaxed" data-i18n={key}>{text}</span>
            </li>
          ))}
        </ul>
      </div>

      <!-- Right: Collaboration mockup -->
      <div
        class="panel-card overflow-hidden rounded-2xl"
        style="box-shadow: 0 0 60px rgba(14,165,233,0.08), 0 40px 80px rgba(0,0,0,0.4);"
      >
        <!-- Mockup header -->
        <div class="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
          <span class="text-xs font-semibold text-white/60">project_db.erd</span>
          <!-- Online avatars -->
          <div class="flex -space-x-2">
            <div class="h-6 w-6 rounded-full border-2 border-[#0a0e1a] bg-[#f97316] flex items-center justify-center text-[9px] text-white font-bold">A</div>
            <div class="h-6 w-6 rounded-full border-2 border-[#0a0e1a] bg-[#8b5cf6] flex items-center justify-center text-[9px] text-white font-bold">B</div>
            <div class="h-6 w-6 rounded-full border-2 border-[#0a0e1a] bg-[#22c55e] flex items-center justify-center text-[9px] text-white font-bold">C</div>
            <div class="h-6 w-6 rounded-full border-2 border-[#0a0e1a] bg-white/[0.1] flex items-center justify-center text-[9px] text-white/60">+2</div>
          </div>
        </div>
        <!-- Canvas area -->
        <div class="relative bg-[#080d18] p-6" style="min-height: 240px;" aria-label="Real-time collaboration mockup">
          <!-- Cursor A -->
          <div class="absolute left-[38%] top-[30%] flex items-start gap-1">
            <svg class="h-4 w-4 text-[#f97316]" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M2 2l5 12 2-4 4-2L2 2z"/>
            </svg>
            <span class="rounded bg-[#f97316] px-1.5 py-0.5 text-[9px] font-bold text-white">Alex</span>
          </div>
          <!-- Cursor B -->
          <div class="absolute left-[62%] top-[55%] flex items-start gap-1">
            <svg class="h-4 w-4 text-[#8b5cf6]" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M2 2l5 12 2-4 4-2L2 2z"/>
            </svg>
            <span class="rounded bg-[#8b5cf6] px-1.5 py-0.5 text-[9px] font-bold text-white">Bob</span>
          </div>
          <!-- Table mockup -->
          <div class="mx-auto w-48 rounded-lg border border-blue-muted/30 bg-blue-deep/10">
            <div class="border-b border-blue-muted/20 bg-blue-deep/20 px-3 py-1.5 text-center text-xs font-bold text-blue-accent">
              users
            </div>
            <div class="space-y-0.5 p-2 text-[10px] text-white/50 font-mono">
              <div>id (PK)</div>
              <div>name</div>
              <div>email</div>
            </div>
          </div>
          <!-- Placeholder label -->
          <p class="absolute bottom-3 right-3 text-[9px] text-white/30" data-i18n="collab.mockupLabel">
            {en.collab.mockupLabel}
          </p>
        </div>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: index.astro에 Collaboration 추가**

```astro
---
import Layout from '../layouts/Layout.astro';
import Nav from '../components/Nav.astro';
import Hero from '../components/Hero.astro';
import AppPreview from '../components/AppPreview.astro';
import Collaboration from '../components/Collaboration.astro';
---

<Layout>
  <Nav />
  <main>
    <Hero />
    <AppPreview />
    <Collaboration />
  </main>
</Layout>
```

- [ ] **Step 3: 개발 서버로 확인**

```bash
npm run dev
```

Expected: 실시간 협업 섹션에 기능 목록(좌)과 협업 목업(우, 커서+아바타)이 표시됨.

- [ ] **Step 4: Commit**

```bash
git add src/components/Collaboration.astro src/pages/index.astro
git commit -m "feat: add Collaboration section with real-time mockup"
```

---

### Task 8: FeatureGrid 컴포넌트

**Files:**
- Create: `src/components/FeatureGrid.astro`
- Modify: `src/pages/index.astro`

- [ ] **Step 1: src/components/FeatureGrid.astro 작성**

```astro
---
import { en } from '../i18n/en';

const features = [
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M17.5 14v3M17.5 20v.01"/><path d="M14 17.5h3M20 17.5h.01"/></svg>`,
    titleKey: 'features.erd.title',
    descKey: 'features.erd.desc',
    title: en.features.erd.title,
    desc: en.features.erd.desc,
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/></svg>`,
    titleKey: 'features.sql.title',
    descKey: 'features.sql.desc',
    title: en.features.sql.title,
    desc: en.features.sql.desc,
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    titleKey: 'features.version.title',
    descKey: 'features.version.desc',
    title: en.features.version.title,
    desc: en.features.version.desc,
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    titleKey: 'features.comment.title',
    descKey: 'features.comment.desc',
    title: en.features.comment.title,
    desc: en.features.comment.desc,
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    titleKey: 'features.permission.title',
    descKey: 'features.permission.desc',
    title: en.features.permission.title,
    desc: en.features.permission.desc,
  },
  {
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
    titleKey: 'features.db.title',
    descKey: 'features.db.desc',
    title: en.features.db.title,
    desc: en.features.db.desc,
  },
] as const;
---

<section class="section-shell border-t border-white/[0.04]">
  <div class="section-inner">
    <!-- Header -->
    <div class="mb-12 text-center md:mb-16">
      <span class="section-kicker" data-i18n="features.label">{en.features.label}</span>
      <h2 class="section-title mt-3">
        <span class="grad-text" data-i18n="features.title">{en.features.title}</span>
      </h2>
      <p class="section-copy mt-4" data-i18n="features.sub">{en.features.sub}</p>
    </div>

    <!-- 3x2 Grid -->
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {features.map(({ icon, titleKey, descKey, title, desc }) => (
        <article
          class="panel-card card-top-line relative rounded-2xl p-6 transition-colors
                 hover:border-white/[0.1] hover:bg-white/[0.04]"
        >
          <div
            class="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl
                   border border-white/[0.08] bg-blue-deep/20 text-blue-accent"
            set:html={icon}
          />
          <h3 class="mb-2 text-base font-bold text-white" data-i18n={titleKey}>{title}</h3>
          <p class="text-sm leading-relaxed text-white/60" data-i18n={descKey}>{desc}</p>
        </article>
      ))}
    </div>
  </div>
</section>
```

- [ ] **Step 2: index.astro에 FeatureGrid 추가**

```astro
---
import Layout from '../layouts/Layout.astro';
import Nav from '../components/Nav.astro';
import Hero from '../components/Hero.astro';
import AppPreview from '../components/AppPreview.astro';
import Collaboration from '../components/Collaboration.astro';
import FeatureGrid from '../components/FeatureGrid.astro';
---

<Layout>
  <Nav />
  <main>
    <Hero />
    <AppPreview />
    <Collaboration />
    <FeatureGrid />
  </main>
</Layout>
```

- [ ] **Step 3: 개발 서버로 확인**

```bash
npm run dev
```

Expected: 3×2 그리드에 6개 기능 카드가 표시됨. 상단 블루 라인과 hover 효과 확인.

- [ ] **Step 4: Commit**

```bash
git add src/components/FeatureGrid.astro src/pages/index.astro
git commit -m "feat: add FeatureGrid with 6 feature cards"
```

---

### Task 9: CTA + Footer 컴포넌트

**Files:**
- Create: `src/components/CTA.astro`
- Create: `src/components/Footer.astro`
- Modify: `src/pages/index.astro`

- [ ] **Step 1: src/components/CTA.astro 작성**

```astro
---
import { en } from '../i18n/en';
import { SERVICE_URL } from '../config/site';
---

<section
  class="section-shell border-t border-white/[0.04] text-center"
  style="background: radial-gradient(ellipse 80% 60% at 50% 100%, rgba(29,78,216,0.2) 0%, transparent 65%);"
>
  <div class="section-inner">
    <h2 class="section-title mb-4">
      <span class="grad-text" data-i18n="cta.title">{en.cta.title}</span>
    </h2>
    <p class="section-copy mb-10" data-i18n="cta.sub">{en.cta.sub}</p>
    <a
      href={SERVICE_URL}
      target="_blank"
      rel="noopener noreferrer"
      class="btn-primary inline-flex items-center gap-2 rounded-xl
             px-10 py-4 text-base font-bold text-white sm:px-12 sm:py-5 sm:text-lg"
      data-i18n="cta.button"
    >
      {en.cta.button}
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"
           stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5 shrink-0" aria-hidden="true">
        <path d="M4 10h12M11 5l5 5-5 5"/>
      </svg>
    </a>
  </div>
</section>
```

- [ ] **Step 2: src/components/Footer.astro 작성**

```astro
---
import { CONTACT_EMAIL } from '../config/site';
import { en } from '../i18n/en';
---

<footer
  class="border-t border-white/[0.04] bg-bg-darkest px-4 py-8 sm:px-6 md:px-10 md:py-10 lg:px-16"
>
  <div class="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
    <!-- Wordmark -->
    <a href="#" class="brand-mark text-sm tracking-[2px] text-white/78 no-underline">
      LIVE ERD
    </a>

    <!-- Contact -->
    <div class="flex items-center gap-6 flex-wrap justify-center">
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        class="text-xs text-white/68 hover:text-white/88 transition-colors"
      >{CONTACT_EMAIL}</a>
    </div>

    <!-- Copyright -->
    <p class="text-xs text-white/56" data-i18n="footer.copyright">
      {en.footer.copyright}
    </p>
  </div>
</footer>
```

- [ ] **Step 3: index.astro 최종 완성**

```astro
---
import Layout from '../layouts/Layout.astro';
import Nav from '../components/Nav.astro';
import Hero from '../components/Hero.astro';
import AppPreview from '../components/AppPreview.astro';
import Collaboration from '../components/Collaboration.astro';
import FeatureGrid from '../components/FeatureGrid.astro';
import CTA from '../components/CTA.astro';
import Footer from '../components/Footer.astro';
---

<Layout>
  <Nav />
  <main>
    <Hero />
    <AppPreview />
    <Collaboration />
    <FeatureGrid />
    <CTA />
  </main>
  <Footer />
</Layout>
```

- [ ] **Step 4: 개발 서버로 전체 페이지 확인**

```bash
npm run dev
```

Expected: 전체 페이지 `Nav → Hero → AppPreview → Collaboration → FeatureGrid → CTA → Footer` 모두 표시됨. 언어 토글로 전체 섹션 텍스트가 전환됨. 모바일 메뉴 동작 확인.

- [ ] **Step 5: 빌드 확인**

```bash
npm run build
```

Expected: `dist/` 디렉토리 생성, 에러 없음.

- [ ] **Step 6: Commit**

```bash
git add src/components/CTA.astro src/components/Footer.astro src/pages/index.astro
git commit -m "feat: add CTA and Footer, complete page assembly"
```

---

### Task 10: GitHub Actions 배포 설정

**Files:**
- Create: `.github/workflows/deploy.yml`

- [ ] **Step 1: .github/workflows/deploy.yml 작성**

```bash
mkdir -p .github/workflows
```

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist/

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deploy.outputs.page_url }}
    steps:
      - uses: actions/deploy-pages@v4
        id: deploy
```

- [ ] **Step 2: Commit**

```bash
git add .github/workflows/deploy.yml
git commit -m "ci: add GitHub Actions workflow for GitHub Pages deploy"
```

- [ ] **Step 3: GitHub 저장소 생성 및 push**

GitHub에서 `live-erd-web` 저장소를 생성한 뒤:

```bash
git remote add origin https://github.com/<your-username>/live-erd-web.git
git push -u origin main
```

Expected: GitHub Actions가 트리거되어 빌드 및 배포가 시작됨. GitHub 저장소 → Settings → Pages에서 Source를 `GitHub Actions`로 설정.

---

## 완료 기준

- [ ] `npm run dev` — 로컬에서 전체 페이지 정상 표시
- [ ] `npm run build` — 빌드 에러 없음
- [ ] 언어 토글 — 한국어 ↔ 영어 전환 정상 동작
- [ ] 모바일 메뉴 — 열기/닫기 정상 동작
- [ ] 모든 CTA 버튼 — `https://live-erd.leejunhyung.com` 링크 정상
- [ ] GitHub Actions — main push 시 자동 배포 성공
