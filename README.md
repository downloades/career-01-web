# CodeOn Career Experience Center — PC 1. Web Developer (Frontend & Backend)

> **Language / 언어**: **English** (below) | [한국어 문서로 이동 (Korean)](#-한국어-문서)

An interactive web-development career experience kiosk application built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**.
Designed for students and visitors at the **CodeOn Career Experience Center (코드온 진로 체험관)**, this app lets anyone visually experience how **Frontend** UI styling, **HTTP/API communication**, and **Backend Database** persistence work together in real time.

---

## Table of Contents (English)

1. [Project Overview](#-project-overview)
2. [Key Features](#-key-features)
3. [Screenshots & Walkthrough](#-screenshots--walkthrough)
4. [Verified Environment & Versions](#-verified-environment--versions)
5. [Project Structure](#-project-structure)
6. [Getting Started (Local Run)](#-getting-started-local-run)
7. [Available Scripts](#-available-scripts)
8. [Configuration & Storage](#-configuration--storage)
9. [한국어 문서 (Korean Documentation)](#-한국어-문서)

---

## 📌 Project Overview

**`career-01-web`** is a single-page interactive simulator where users act as a **Web Developer**:
- **Korean-Language System (`lang="ko"`)**: The entire application UI—including all screens, buttons, labels, 7-step guided tour, default title, and timestamps (`ko-KR`)—is built in **Korean** for Korean career-experience booth visitors.
- **Frontend**: Modify theme colors, card border-radius, layout direction, and heading text, and immediately see both the **live CSS/HTML code** and the **rendered browser preview** update.
- **Backend & API**: Click **Like** or submit a **1-line Guestbook** message to trigger a simulated `POST` API request (`/api/likes`, `/api/guestbook`) with an animated **Data Flow Bridge** packet and `[200 OK]` response badge.
- **Database**: Watch the **Virtual Backend DB Dashboard** update in real time and persist data in `localStorage`.
- **Kiosk-Ready**: Includes a **Start Screen**, a **7-step Interactive Guided Tour** (Spotlight & All-at-Once Overview modes), a one-click **Reset** button, and **60-second inactivity auto-reset**.

---

## ✨ Key Features

| Area | Feature | Details |
| :--- | :--- | :--- |
| **Start Screen** | 3-Step Intro Kiosk | Introduces *Step 1: UI Design*, *Step 2: API Data Transmission*, and *Step 3: Result & DB Check*. Users can start with or without the guided tour. |
| **Guided Tour** | 7-Step Interactive Overlay | Supports both **Step-by-Step Spotlight** (`1 / 7` to `7 / 7`) and **Overview** mode to explain every panel in the workspace. |
| **Frontend Controls** | Live Style Customizer | <ul><li>**5 Theme Presets**: Blue, Emerald, Purple, Orange, Dark Mode (`THEME_PRESETS`)</li><li>**Border Radius Slider**: `0px` – `32px` (default `16px`)</li><li>**Layout Toggle**: Horizontal (`가로형`) vs. Vertical (`세로형`)</li><li>**Title Input**: Live heading text editor</li></ul> |
| **Code Viewer** | Real-Time CSS / HTML | Dynamically renders the exact CSS (`background`, `border-radius`, `display`, `flex-direction`) and HTML (`<div class="card"><h1>...</h1></div>`) matching current UI settings. |
| **Data Flow Bridge** | Animated API Packet | Visualizes `POST /api/likes` and `POST /api/guestbook` with a flying glowing packet and `[200 OK]` status badge. |
| **Live Preview** | Browser Mockup Frame | Renders a simulated browser (`https://codeon.hs.kr/web-booth`) with smooth count-up animation for likes. |
| **Virtual DB** | Backend DB Dashboard | Displays total likes and guestbook entries with timestamps and a `NEW` badge, persisted via `localStorage`. |
| **Auto Reset** | Kiosk Idle Timer | Automatically resets all state and returns to the Start Screen after **60 seconds** of inactivity (`IDLE_TIMEOUT_MS = 60_000`). |

---

## 📸 Screenshots & Walkthrough

### 1. Start Screen (Entry Kiosk)
> Entry screen introducing the 3 core steps of web development. Visitors can click **"체험 시작하기" (Start with Tour)** or skip directly to the workspace.

![Start Screen](docs/images/01-start-screen.png)

---

### 2. Interactive Guided Tour (`1 / 7` Spotlight)
> When starting with the tour enabled, a spotlight overlay highlights each UI section step by step (Frontend Controls → Live Code → Backend API → Data Bridge → Browser Preview → Virtual DB → Reset).

![Guided Tour Overlay](docs/images/02-guided-tour.png)

---

### 3. Main 3-Column Workspace (Default State)
> The workspace is divided into **Left (45%)**: Frontend Style Controls & Backend API Triggers, **Center**: API Data Flow Bridge, and **Right (55%)**: Live Browser Preview & Virtual Backend DB Dashboard.

![Main Workspace](docs/images/03-main-workspace.png)

---

### 4. Live Interaction (Dark Mode + Like + Guestbook)
> Selecting **Dark Mode (`다크모드`)** updates the live CSS (`background: #0f172a`) and preview immediately. Clicking **Like** and submitting `"웹 개발자 체험 재미있어요!"` updates both the preview counter (`좋아요 1개`) and the Virtual Backend DB (`총 좋아요 1`, `총 1건` with `NEW` badge).

![Live Interaction](docs/images/04-live-interaction.png)

---

## 💻 Verified Environment & Versions

This project was built, run, and verified on the following machine and toolchain versions:

### Host Machine & System Tools
| Component | Version / Specification |
| :--- | :--- |
| **Operating System** | Microsoft Windows 11 Pro (`10.0.26200`, 64-bit) |
| **Processor (CPU)** | Intel(R) Core(TM) i5-4590 CPU @ 3.30GHz |
| **Node.js** | `v24.15.0` |
| **npm** | `11.12.1` |
| **Git** | `2.56.1.windows.2` |

### Project Dependencies (`package.json`)
| Package | Version | Role |
| :--- | :--- | :--- |
| `react` | `^19.3.1` | UI component library |
| `react-dom` | `^19.3.1` | React DOM renderer |
| `lucide-react` | `^1.76.0` | Icon set |
| `vite` | `^8.3.6` | Dev server & bundler (configured on port `5171`) |
| `@vitejs/plugin-react` | `^6.1.2` | Official Vite React plugin (Oxc-powered) |
| `typescript` | `~7.0.2` | Static type checking |
| `tailwindcss` | `^4.3.5` | Utility-first CSS framework |
| `@tailwindcss/vite` | `^4.3.5` | Tailwind CSS v4 Vite integration |
| `oxlint` | `^1.90.0` | Fast JavaScript/TypeScript linter |

---

## 📂 Project Structure

```text
career-01-web/
├── docs/
│   └── images/                      # Captured local execution screenshots
│       ├── 01-start-screen.png
│       ├── 02-guided-tour.png
│       ├── 03-main-workspace.png
│       └── 04-live-interaction.png
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/                      # Static SVG/PNG assets
│   ├── components/
│   │   ├── ControlPanel.tsx         # Left panel: Theme, radius, layout, title, live code, API buttons
│   │   ├── DataFlowBridge.tsx       # Center bridge: Animated API packet & [200 OK] badge
│   │   ├── GuideBanner.tsx          # Top banner explaining Frontend vs Backend roles
│   │   ├── Header.tsx               # Top bar with logo, tour button, and Reset button
│   │   ├── PreviewAndDbPanel.tsx    # Right panel: Browser mockup preview & Virtual DB dashboard
│   │   ├── StartScreen.tsx          # Initial kiosk welcome screen
│   │   └── TourOverlay.tsx          # 7-step spotlight & overview tour modal
│   ├── App.tsx                      # Root state, localStorage sync, 60s idle auto-reset
│   ├── index.css                    # Tailwind CSS entry & custom animations
│   ├── main.tsx                     # React DOM mount point
│   └── types.ts                     # Theme presets, TypeScript interfaces, default constants
├── .env.example                     # Example environment variables (VITE_API_BASE_URL)
├── .oxlintrc.json                   # Oxlint configuration
├── index.html                       # HTML entry point
├── package.json                     # Dependencies & npm scripts
├── start.bat                        # Windows one-click launcher (installs & runs on port 5171)
├── tsconfig.json                    # TypeScript root config
├── tsconfig.app.json                # App TypeScript config
├── tsconfig.node.json               # Vite/Node TypeScript config
├── vite.config.ts                   # Vite configuration (server.port = 5171)
└── README.md                        # Bilingual documentation (English & Korean)
```

---

## 🚀 Getting Started (Local Run)

### Option 1: Using `npm` (All Platforms)
```bash
# 1. Clone the repository
git clone https://github.com/downloades/carrer-01-web.git
cd carrer-01-web

# 2. Install dependencies
npm install

# 3. Start the local development server (http://localhost:5171)
npm run dev
```
Open **`http://localhost:5171`** in your browser.

### Option 2: Windows One-Click Launcher (`start.bat`)
Double-click `start.bat` in the project root. It automatically:
1. Checks that `node` / `npm` are available in `PATH`.
2. Runs `npm install` if `node_modules` does not exist.
3. Launches `npm run dev -- --open` and opens `http://localhost:5171` in your default browser.

---

## 🛠️ Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite dev server on `http://localhost:5171` with HMR. |
| `npm run build` | Runs TypeScript build (`tsc -b`) and bundles production assets into `dist/`. |
| `npm run lint` | Runs `oxlint` across the codebase. |
| `npm run preview` | Previews the production `dist/` build locally. |

---

## ⚙️ Configuration & Storage

- **Dev Server Port**: Configured to `5171` in `vite.config.ts`.
- **Environment Variables**: See `.env.example` (`VITE_API_BASE_URL=` placeholder; place actual local overrides in `.env.local`, which is gitignored).
- **`localStorage` Keys** (defined in `src/types.ts`):
  - `codeon_web_booth_likes` — Persists the total likes count.
  - `codeon_web_booth_guestbook` — Persists the array of guestbook entries.

> This system was built with **Google Antigravity** (AI coding assistant).

---
---

# 🇰🇷 한국어 문서

> **언어 / Language**: [English Documentation (영문 문서로 이동)](#-codeon-career-experience-center--pc-1-web-developer-frontend--backend) | **한국어**

**React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**로 제작된 **코드온 진로 체험관 — PC 1. 웹 개발자 (Frontend & Backend)** 인터랙티브 체험 웹 애플리케이션입니다.
학생과 체험 방문객이 웹 개발자가 하는 일(**프론트엔드 화면 설계 → API 데이터 전송 → 백엔드 데이터베이스 저장**)을 한눈에 보고 직접 조작하며 직관적으로 이해할 수 있도록 구성되어 있습니다.

---

## 목차 (한국어)

1. [프로젝트 개요](#-프로젝트-개요)
2. [주요 기능](#-주요-기능)
3. [실행 화면 스크린샷 및 상세 설명](#-실행-화면-스크린샷-및-상세-설명)
4. [검증된 개발 환경 및 버전 정보](#-검증된-개발-환경-및-버전-정보)
5. [프로젝트 폴더 구조](#-프로젝트-폴더-구조)
6. [로컬 실행 방법](#-로컬-실행-방법)
7. [사용 가능한 스크립트](#-사용-가능한-스크립트)
8. [설정 및 저장소 정보](#-설정-및-저장소-정보)

---

## 📌 프로젝트 개요

**`career-01-web`**은 사용자가 직접 **웹 개발자**가 되어 아래 과정을 체험하는 키오스크형 단일 페이지 애플리케이션(SPA)입니다:
- **한국어 기반 UI 시스템 (`lang="ko"`)**: 시작 화면, 조작 패널, 7단계 가이드 투어, 기본 문구, 시간 표시(`ko-KR`) 등 **전체 시스템 인터페이스와 콘텐츠가 한국어로 제작**되어 있습니다.
- **Frontend(프론트엔드)**: 테마 색상, 모서리 둥글기, 가로/세로 배치, 제목 텍스트를 바꾸면 **실시간 CSS/HTML 코드**와 **브라우저 미리보기**가 즉시 함께 바뀝니다.
- **Backend & API(백엔드 통신)**: **좋아요** 버튼이나 **한 줄 방명록**을 전송하면 중앙의 **API 데이터 전송 브리지**를 통해 패킷이 날아가고 `[POST /api/likes 200 OK]`, `[POST /api/guestbook 200 OK]` 응답 배지가 표시됩니다.
- **Database(데이터베이스)**: 전송된 데이터는 우측 하단 **가상 백엔드 DB 현황판**에 즉시 반영되며 브라우저 `localStorage`에 저장됩니다.
- **체험 부스 최적화**: **시작 화면**, **7단계 화면 구성 안내 투어**(한눈에 보기 / 하나씩 보기), **처음으로(Reset)** 버튼, **60초 무입력 자동 초기화** 기능을 기본 탑재했습니다.

---

## ✨ 주요 기능

| 영역 | 기능 | 상세 설명 |
| :--- | :--- | :--- |
| **시작 화면** | 3단계 인트로 키오스크 | *STEP 1 화면 디자인*, *STEP 2 API 데이터 전송*, *STEP 3 결과 & DB 확인*을 소개하며, 안내 투어 포함 시작 또는 바로 시작을 선택할 수 있습니다. |
| **화면 안내 투어** | 7단계 인터랙티브 오버레이 | **하나씩 보기**(`1 / 7` ~ `7 / 7` 스포트라이트)와 **한눈에 보기** 모드를 지원하여 각 UI 영역의 역할을 쉽게 설명합니다. |
| **Frontend 조작기** | 실시간 스타일 커스터마이저 | <ul><li>**5가지 테마 컬러**: 블루, 에메랄드, 퍼플, 오렌지, 다크모드 (`THEME_PRESETS`)</li><li>**모서리 둥글기 슬라이더**: `0px` ~ `32px` (기본 `16px`)</li><li>**레이아웃 배치 토글**: 가로형 (`horizontal`) / 세로형 (`vertical`)</li><li>**제목 입력창**: 실시간 웹페이지 제목 수정</li></ul> |
| **실시간 코드 뷰어** | CSS / HTML 코드 동기화 | 사용자가 바꾼 디자인 설정에 따라 실제 CSS(`background`, `border-radius`, `display`, `flex-direction`)와 HTML(`<div class="card"><h1>...</h1></div>`) 코드가 실시간으로 바뀝니다. |
| **데이터 전송 브리지** | API 패킷 애니메이션 | 좋아요/방명록 전송 시 빛나는 패킷이 왼쪽에서 오른쪽으로 날아가는 애니메이션과 `[200 OK]` 상태 배지를 보여줍니다. |
| **실시간 미리보기** | 브라우저 목업 프레임 | 실제 웹사이트(`https://codeon.hs.kr/web-booth`)처럼 렌더링되며 좋아요 수 카운트업 애니메이션을 제공합니다. |
| **가상 백엔드 DB** | DB 현황판 | 총 좋아요 수와 방명록 목록(작성 시각 및 `NEW` 배지 포함)을 표시하며 `localStorage`에 저장됩니다. |
| **자동 초기화** | 키오스크 유휴 타이머 | **60초** 동안 사용자 입력이 없으면 자동으로 모든 상태를 초기화하고 시작 화면으로 돌아갑니다 (`IDLE_TIMEOUT_MS = 60_000`). |

---

## 📸 실행 화면 스크린샷 및 상세 설명

### 1. 시작 화면 (Start Screen)
> 부스 체험을 시작하기 전 웹 개발의 3단계 흐름을 한눈에 안내하는 화면입니다. **"체험 시작하기"**를 누르면 화면 안내 투어와 함께 시작하고, 하단 링크로 안내를 건너뛰고 바로 시작할 수도 있습니다.

![시작 화면](docs/images/01-start-screen.png)

---

### 2. 화면 구성 안내 투어 (`1 / 7` 스포트라이트)
> **"체험 시작하기"**를 누르면 어두운 배경 위에 각 영역을 순서대로 강조해 주는 7단계 가이드 투어가 열립니다. 상단 바에서 **한눈에 보기 / 하나씩 보기** 전환이 가능합니다.

![화면 구성 안내 투어](docs/images/02-guided-tour.png)

---

### 3. 메인 3단 워크스페이스 (기본 화면)
> 왼쪽(45%)은 **Frontend 실시간 스타일 조작기 & Backend API 통신 체험기**, 중앙은 **API 데이터 전송 브리지**, 오른쪽(55%)은 **실시간 브라우저 미리보기 & 가상 백엔드 DB 현황판**으로 구성되어 있습니다.

![메인 워크스페이스](docs/images/03-main-workspace.png)

---

### 4. 실시간 상호작용 화면 (다크모드 + 좋아요 + 방명록 등록)
> **다크모드** 테마를 선택하면 실시간 CSS 코드(`background: #0f172a`)와 오른쪽 브라우저 미리보기가 즉시 어두운 테마로 바뀝니다. **좋아요!** 버튼을 누르고 `"웹 개발자 체험 재미있어요!"` 방명록을 전송하면 미리보기(`좋아요 1개`)와 가상 백엔드 DB 현황판(`총 좋아요 1`, `총 1건` 및 `NEW` 배지)에 즉시 반영됩니다.

![실시간 상호작용 화면](docs/images/04-live-interaction.png)

---

## 💻 검증된 개발 환경 및 버전 정보

본 프로젝트는 아래 실제 컴퓨터 환경 및 도구 버전에서 빌드·실행·화면 촬영까지 검증되었습니다.

### 내 컴퓨터(호스트) 환경 및 시스템 도구 버전
| 항목 | 버전 / 사양 |
| :--- | :--- |
| **운영체제 (OS)** | Microsoft Windows 11 Pro (`10.0.26200`, 64비트) |
| **프로세서 (CPU)** | Intel(R) Core(TM) i5-4590 CPU @ 3.30GHz |
| **Node.js** | `v24.15.0` |
| **npm** | `11.12.1` |
| **Git** | `2.56.1.windows.2` |

### 프로젝트 패키지 버전 (`package.json`)
| 패키지 | 버전 | 역할 |
| :--- | :--- | :--- |
| `react` | `^19.3.1` | UI 컴포넌트 라이브러리 |
| `react-dom` | `^19.3.1` | React DOM 렌더러 |
| `lucide-react` | `^1.76.0` | 아이콘 라이브러리 |
| `vite` | `^8.3.6` | 개발 서버 및 번들러 (`5171` 포트 사용) |
| `@vitejs/plugin-react` | `^6.1.2` | 공식 Vite React 플러그인 (Oxc 기반) |
| `typescript` | `~7.0.2` | 정적 타입 검사 |
| `tailwindcss` | `^4.3.5` | 유틸리티 우선 CSS 프레임워크 |
| `@tailwindcss/vite` | `^4.3.5` | Tailwind CSS v4 Vite 플러그인 |
| `oxlint` | `^1.90.0` | 고속 JavaScript/TypeScript 린터 |

---

## 📂 프로젝트 폴더 구조

```text
career-01-web/
├── docs/
│   └── images/                      # 로컬 실행 스크린샷 이미지
│       ├── 01-start-screen.png
│       ├── 02-guided-tour.png
│       ├── 03-main-workspace.png
│       └── 04-live-interaction.png
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/                      # 정적 SVG/PNG 리소스
│   ├── components/
│   │   ├── ControlPanel.tsx         # 좌측 패널: 테마, 둥글기, 배치, 제목, 실시간 코드, API 전송
│   │   ├── DataFlowBridge.tsx       # 중앙 브리지: API 패킷 애니메이션 및 [200 OK] 배지
│   │   ├── GuideBanner.tsx          # 상단 배너: 웹 개발자 직업 및 체험 안내
│   │   ├── Header.tsx               # 상단 헤더: 로고, 화면 안내 버튼, 처음으로(Reset) 버튼
│   │   ├── PreviewAndDbPanel.tsx    # 우측 패널: 브라우저 미리보기 및 가상 백엔드 DB 현황판
│   │   ├── StartScreen.tsx          # 초기 시작 화면 (3단계 소개)
│   │   └── TourOverlay.tsx          # 7단계 스포트라이트 / 한눈에 보기 가이드 투어
│   ├── App.tsx                      # 전역 상태, localStorage 연동, 60초 자동 초기화
│   ├── index.css                    # Tailwind CSS 엔트리 및 커스텀 애니메이션
│   ├── main.tsx                     # React DOM 마운트 엔트리
│   └── types.ts                     # 테마 프리셋, TypeScript 타입, 기본 상수 정의
├── .env.example                     # 환경 변수 예시 (VITE_API_BASE_URL)
├── .oxlintrc.json                   # Oxlint 설정 파일
├── index.html                       # HTML 엔트리 파일
├── package.json                     # 의존성 및 npm 스크립트
├── start.bat                        # Windows 원클릭 실행 배치 파일 (자동 설치 및 5171 포트 실행)
├── tsconfig.json                    # TypeScript 루트 설정
├── tsconfig.app.json                # 앱용 TypeScript 설정
├── tsconfig.node.json               # Vite/Node용 TypeScript 설정
├── vite.config.ts                   # Vite 설정 (server.port = 5171)
└── README.md                        # 영문/한국어 통합 문서
```

---

## 🚀 로컬 실행 방법

### 방법 1: 터미널에서 `npm`으로 실행 (공통)
```bash
# 1. 레포지토리 복제
git clone https://github.com/downloades/carrer-01-web.git
cd carrer-01-web

# 2. 의존성 패키지 설치
npm install

# 3. 로컬 개발 서버 실행 (http://localhost:5171)
npm run dev
```
실행 후 브라우저에서 **`http://localhost:5171`** 주소로 접속하면 됩니다.

### 방법 2: Windows 원클릭 실행 (`start.bat`)
프로젝트 루트의 `start.bat` 파일을 더블 클릭하면 아래 과정이 자동으로 실행됩니다:
1. 시스템 `PATH`에 `node` / `npm`이 설치되어 있는지 확인합니다.
2. `node_modules` 폴더가 없으면 `npm install`을 자동 실행합니다.
3. `npm run dev -- --open`을 실행하여 기본 브라우저로 `http://localhost:5171`을 엽니다.

---

## 🛠️ 사용 가능한 스크립트

| 명령어 | 설명 |
| :--- | :--- |
| `npm run dev` | `http://localhost:5171` 포트에서 HMR이 활성화된 Vite 개발 서버를 실행합니다. |
| `npm run build` | TypeScript 컴파일(`tsc -b`) 후 `dist/` 폴더에 프로덕션 빌드를 생성합니다. |
| `npm run lint` | `oxlint`를 사용해 코드 린트 검사를 실행합니다. |
| `npm run preview` | 빌드된 `dist/` 결과물을 로컬에서 미리보기 서버로 실행합니다. |

---

## ⚙️ 설정 및 저장소 정보

- **개발 서버 포트**: `vite.config.ts`에서 `5171`번 포트로 고정되어 있습니다.
- **환경 변수**: `.env.example`을 참고하세요 (`VITE_API_BASE_URL=`). 실제 로컬 설정은 `.env.local`에 작성하며 Git에 커밋되지 않습니다.
- **`localStorage` 키** (`src/types.ts`에 정의):
  - `codeon_web_booth_likes` — 누적 좋아요 수 저장
  - `codeon_web_booth_guestbook` — 방명록 목록 배열 저장

> 이 시스템은 AI 코딩 어시스턴트 **Google Antigravity**를 통해 제작되었습니다.
