# Live ERD 공식 웹사이트 디자인 스펙

**날짜:** 2026-04-06
**상태:** 승인됨
**저장소:** live-erd-web (GitHub Pages 배포)

---

## 1. 개요

Live ERD 서비스를 소개하는 공식 랜딩 페이지. 단일 페이지 스크롤 구조로 서비스의 핵심 가치(팀과 함께하는 실시간 DB 설계)를 전달하고, `https://live-erd.leejunhyung.com` 으로 연결하는 CTA를 제공한다.

다운로드 없는 웹 서비스이므로 Download 섹션 대신 서비스 직행 CTA 섹션으로 구성한다. 가이드 페이지는 포함하지 않는다.

---

## 2. 요구사항

### 기술 스택
- **프레임워크:** Astro (정적 사이트 생성) — clix-web과 동일
- **스타일링:** Tailwind CSS — clix-web과 동일
- **호스팅:** GitHub Pages
- **배포:** GitHub Actions (main 브랜치 push 시 자동 배포)

### 언어
- 한국어 + 영어 동시 지원
- 기본 언어: 한국어, 언어 토글로 영어 전환
- 클라이언트 사이드 언어 전환 (페이지 리로드 없음)
- 선택 언어 localStorage에 저장
- 콘텐츠: `src/i18n/ko.ts` / `src/i18n/en.ts` 키-값 정의

### 포지셔닝
- **타겟:** 개발팀 (DB 설계 협업이 필요한 팀)
- **핵심 메시지:** 실시간 협업 ERD 도구

---

## 3. 디자인 시스템

clix-web과 동일한 디자인 언어를 사용한다. 추가 조정 없이 그대로 가져온다.

### 컬러 토큰

| 토큰 | 값 | 용도 |
|------|----|------|
| `bg-base` | `#0a0e1a` | 페이지 배경 |
| `accent-gradient` | `#1d4ed8 → #0ea5e9` | Primary 버튼, 강조 |
| `accent-mid` | `#60a5fa` | 섹션 레이블, 카드 아이콘 |
| `text-primary` | `#f8fafc` | 헤드라인 |
| `text-secondary` | `#94a3b8` | 바디 텍스트 |
| `text-muted` | `#475569` | 보조 정보, 비활성 |
| `surface` | `rgba(255,255,255,0.04)` | 카드, 패널 배경 |
| `border-accent` | `rgba(59,130,246,0.2)` | 카드 테두리 |

### 타이포그래피

| 역할 | 크기 | 굵기 | 색상 |
|------|------|------|------|
| Hero Headline | 36~40px | 700 | text-primary |
| Section Headline | 20~24px | 600 | text-primary |
| Section Label | 11px / uppercase / letter-spacing:2px | 400 | accent-mid |
| Body | 14~15px | 400 | text-secondary |
| Caption / Muted | 11~12px | 400 | text-muted |

### 컴포넌트

**버튼**
- Primary: `background: linear-gradient(90deg, #1d4ed8, #0ea5e9)`, 흰색 텍스트, border-radius:6px
- Outline: `border: 1px solid rgba(59,130,246,0.4)`, text: accent-mid
- 언어 토글: 알약형 (`border-radius:20px`), 활성 탭 배경 강조

**피처 카드**
- `background: rgba(59,130,246,0.06)`, `border: 1px solid rgba(59,130,246,0.15)`
- 상단 강조선: `border-top: 2px solid #1d4ed8`
- border-radius: 8px

**배지**
- Hero 배지: 블루 dot + 알약형 테두리, `rgba(59,130,246,0.1)` 배경
- DB 타입 태그: 소형 라운드 태그

**Nav**
- `backdrop-filter: blur(8px)`, 하단 `border-bottom: 1px solid rgba(59,130,246,0.15)`
- 스크롤 시 고정 (sticky)

**글로우 효과**
- Hero: `radial-gradient(ellipse at top, rgba(29,78,216,0.3) 0%, transparent 70%)`
- 섹션별 미묘한 블루 글로우 (clix-web 동일)

### 스페이싱 & 레이아웃

- 컨테이너: `max-w-6xl` (1152px), `px-6`
- 섹션 패딩: `py-24` (96px)
- 피처 카드 그리드: `grid-cols-3 gap-6` (데스크톱) / `grid-cols-1` (모바일)
- 협업 섹션: `lg:grid-cols-2` (텍스트 좌 / 목업 우)
- 반응형: 모바일 우선, `sm` / `lg` 브레이크포인트

---

## 4. 페이지 구조 (단일 스크롤)

```
Nav → Hero → App Preview → 실시간 협업 → 기능 그리드 → CTA → Footer
```

---

### 4.1 Navigation

**레이아웃:** sticky 상단 바, 좌: 워드마크, 우: 언어 토글 + 시작하기 버튼

**요소:**
- 워드마크: `LIVE ERD` (letter-spacing: 1px, accent-mid 색상) — 로고 준비 시 교체
- 언어 토글: `한국어 / EN` 알약형 버튼
- CTA 버튼: Primary 그라디언트, `https://live-erd.leejunhyung.com` 링크

**스타일:** backdrop-blur, 블루 하단 보더

---

### 4.2 Hero

**목표:** 첫 화면에서 "팀과 함께하는 실시간 ERD 도구"를 즉시 전달
**레이아웃:** 풀 뷰포트 높이, 중앙 정렬, 세로 배치

**요소 (위→아래):**
1. 배지: `실시간 협업 ERD 도구 · 무료` (블루 dot + 알약형)
2. 로고/워드마크: 96×96 영역 (로고 준비 시 이미지로 교체)
3. **헤드라인 (한):** "팀과 함께 설계하는 데이터베이스"
4. **헤드라인 (영):** "Database design, together in real time."
5. **서브헤드라인 (한):** "여러 사람이 동시에 ERD를 편집하고, 변경 사항이 즉시 반영됩니다"
6. **서브헤드라인 (영):** "Collaborate on your database schema in real time. No conflicts, no waiting."
7. DB 지원 배지: `PostgreSQL · MySQL · MariaDB · Oracle`
8. CTA 버튼: "무료로 시작하기 →" / "Start for free →" → `https://live-erd.leejunhyung.com`

**배경:** radial-gradient 블루 글로우 (위쪽 집중)

---

### 4.3 App Preview

**목표:** 실제 ERD 에디터 화면을 시각화
**레이아웃:** 중앙 정렬, 브라우저 창 형태의 스크린샷 프레임

**프레임:** 브라우저 창 프레임 (탭바 + URL바 모양) + 블루 글로우 그림자. clix-web의 macOS 창 프레임과 달리 웹 서비스에 맞게 브라우저 형태로 한다.
**스크린샷:** 초기에는 플레이스홀더, 추후 실제 스크린샷으로 교체

---

### 4.4 실시간 협업

**목표:** live-erd의 핵심 차별점인 실시간 협업을 전용 섹션으로 상세 소개
**레이아웃:** 섹션 헤더 + 좌: 텍스트 & 기능 목록 / 우: 협업 목업

**섹션 헤더:**
- 레이블: `REAL-TIME COLLABORATION`
- 제목 (한): "충돌 없는 실시간 동시 편집"
- 제목 (영): "Real-time editing. Zero conflicts."
- 설명 (한): "CRDT 기반으로 여러 명이 동시에 편집해도 충돌이 발생하지 않습니다"
- 설명 (영): "CRDT-based sync means multiple teammates can edit at the same time without conflicts."

**기능 목록 (4개):**
1. 실시간 커서 위치 공유
2. 접속 중인 팀원 표시
3. Undo / Redo (Command Pattern)
4. CRDT 기반 충돌 없는 편집

**우측 목업:** 여러 커서가 동시에 움직이는 ERD 캔버스 (플레이스홀더)

---

### 4.5 기능 그리드

**목표:** 나머지 핵심 기능을 카드 그리드로 빠르게 전달
**레이아웃:** 섹션 헤더 + 6개 카드 (3열 × 2행)

**섹션 헤더:**
- 제목 (한): "강력한 ERD 편집 도구"
- 제목 (영): "Everything you need for database design"

**카드 6개:**

| 카드 | 아이콘 | 한국어 제목 | 설명 |
|------|--------|------------|------|
| ERD 편집기 | ◈ | ERD 편집기 | 테이블·컬럼·관계선을 시각적으로 편집. 1:1, 1:N, N:M 관계 지원 |
| SQL Import/Export | ⇅ | SQL Import / Export | SQL DDL로 ERD를 자동 생성하거나, 현재 ERD를 SQL로 내보냅니다. PostgreSQL · MySQL 지원 |
| 버전 관리 | ⧖ | 버전 관리 | 수동·자동 스냅샷 생성 및 복원으로 ERD 변경 이력을 관리 |
| 댓글 & 멘션 | 💬 | 댓글 & 멘션 | 테이블·컬럼·관계선 단위로 댓글을 달고 팀원을 멘션 |
| 권한 관리 | 🔐 | 권한 관리 | OWNER / ADMIN / EDITOR / VIEWER 역할로 세밀한 접근 제어 |
| 다중 DB 지원 | 🗄 | 다중 DB 지원 | PostgreSQL, MySQL, MariaDB, Oracle 문법에 맞는 ERD 작성 |

---

### 4.6 CTA

**목표:** 명확한 서비스 진입 유도
**레이아웃:** 중앙 정렬, 블루 글로우 배경

**요소:**
- 헤드라인 (한): "지금 무료로 시작하세요"
- 헤드라인 (영): "Start designing your database, for free."
- 설명 (한): "회원가입 후 바로 팀을 초대할 수 있습니다"
- 설명 (영): "Sign up and invite your team instantly."
- CTA 버튼 (대형): "무료로 시작하기 →" / "Start for free →" → `https://live-erd.leejunhyung.com`

---

### 4.7 Footer

**요소:**
- 좌: 워드마크 (`LIVE ERD`)
- 중: 저작권 `© 2026 Live ERD`
- 우: 개발자 연락처 (선택)

---

## 5. 다국어 처리

clix-web과 동일한 방식:
- 페이지 로드 시 `navigator.language` 감지 → 한국어면 KO, 그 외 EN
- Nav 토글로 즉시 전환 (페이지 리로드 없음)
- 선택 언어 `localStorage`에 저장
- 콘텐츠: `src/i18n/ko.ts` / `src/i18n/en.ts`

---

## 6. 배포

- **저장소:** `live-erd-web` (별도 GitHub 저장소)
- **작업 디렉토리:** `/Users/junhyunglee/Workspace/projects/live-erd-web`
- **GitHub Actions:** main 브랜치 push → Astro 빌드 → GitHub Pages 배포
- **커스텀 도메인:** 추후 CNAME 설정 (현재 미정)

---

## 7. 자산

| 자산 | 위치 | 용도 |
|------|------|------|
| 로고 | 추후 추가 | Nav 워드마크, Hero 아이콘 교체 |
| ERD 에디터 스크린샷 | 추후 추가 | App Preview 섹션 |
| 협업 목업 | 추후 추가 | 실시간 협업 섹션 우측 |

---

## 8. 스코프 외 (현재 버전)

- 가이드 / How-it-works 섹션 또는 별도 페이지
- 소셜 로그인 / OAuth 연동
- 분석 도구 (GA 등)
- 다크/라이트 모드 토글 (다크 고정)
- 요금제 / 플랜 페이지
- 로그인 상태에 따른 CTA 분기
