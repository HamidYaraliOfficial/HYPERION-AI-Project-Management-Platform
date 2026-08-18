# HYPERION — AI Project Management Platform

**An AI-native project management operating system** — Jira + Linear + Notion + Slack + GitHub Projects + an AI Project Manager, unified in a single workspace.

Web client: **Next.js 14 · React 18 · TypeScript · Tailwind CSS**
Backend: **Kotlin · Spring Boot 3 · PostgreSQL · Redis · WebSocket**

Languages: **English** · **فارسی** · **中文**
Themes: Windows 11 Light · Windows 11 Dark · Windows Default · Crimson (Red) · Deep Blue (Blue)

---

## 🌐 Language

- [🇺🇸 English](#-english)
- [🇮🇷 فارسی](#-فارسی)
- [🇨🇳 中文](#-中文)

---
---

## 🇺🇸 English

### Overview

HYPERION is a full workspace for planning, building, and shipping software as a team: **organizations → workspaces → teams → projects → sprints → tasks**, with documents, chat, Git integration, analytics, automation, and an AI Project Manager layered on top. The web client ships with real drag-and-drop Kanban, a sortable/filterable table view, a month calendar, a Gantt-style timeline, sprint burndown charts, a Notion-style document editor, Slack-style chat, and a Ctrl+K command palette — all fully localized in English, Persian (RTL) and Chinese, with five Fluent/Windows‑11‑inspired themes.

### Key Features

- **Multi-level workspace** — Organization → Workspace → Team → Project → Sprint → Task, with role-based access control (Owner, Admin, Manager, Developer, Designer, Member, Viewer).
- **Task management** — Kanban board (real drag & drop), Table, Calendar, and Timeline/Gantt views; subtasks, dependencies, checklists, labels, comments, and Git references.
- **Sprints** — planning, start/complete lifecycle, velocity, burndown chart, completion rate, scope-change tracking.
- **Roadmap** — visual, zoomable timeline of initiatives across projects with progress and risk status.
- **Documents** — Notion-style block editor (headings, checklists, code, callouts), favorites, version history, AI summarize / extract action items.
- **Chat** — channels, private channels, reactions, threads, pinned messages, real-time delivery over WebSocket/STOMP.
- **Notifications** — assignment, mention, comment, deadline, sprint, Git and AI events, delivered in real time and available via REST for reconnects/mobile.
- **Git integration** — connected repositories, pull requests, commits, signed webhooks (HMAC verified), automatic task updates on PR merge.
- **AI Project Manager** — tool-based and permission-aware: proposes an **action preview** (e.g. "create Sprint 26 with 8 tasks") that a human must approve before anything with a side effect actually runs. Answers questions like *"What tasks might miss their deadline?"* or *"Who has the most workload?"* using real workspace data via a RAG knowledge layer.
- **Automation engine** — event-based rules ("when PR merges → move task to Review", "when due date is near → notify assignee"), executed asynchronously off the request thread.
- **Analytics** — cycle time, lead time, velocity, burn-up, overdue rate, and a computed per-project health score.
- **Admin panel** — organizations, users, roles & permissions, billing, AI usage, integrations, webhooks, audit logs, feature flags, system health.
- **Working hours widget** — you enter your organization's weekly business hours once; HYPERION computes live "Open now / Opens in 2h 15m" style status using real date math (see `lib/utils/workingHours.ts`), shown in the top bar, dashboard, and Settings.
- **Internationalization** — English, Persian, and Chinese, with correct RTL layout for Persian and LTR for English/Chinese, driven by a central dictionary (no hardcoded strings).
- **Theming** — Windows 11 Light, Windows 11 Dark, Windows Default, Crimson (red), Deep Blue, plus compact/comfortable density, all persisted per browser.
- **Command palette** — `Ctrl/Cmd + K` to jump to any project, task, or page, or trigger quick actions.

### Tech Stack

| Layer | Technology |
|---|---|
| Web frontend | Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion, Zustand, dnd-kit, Recharts |
| Backend | Kotlin, Spring Boot 3 (Web, Security, Data JPA, WebSocket, Validation, Actuator) |
| Database | PostgreSQL 16 (+ pgvector for AI embeddings), Flyway migrations |
| Cache / real-time | Redis, STOMP over WebSocket |
| Auth | JWT (access + refresh), BCrypt password hashing, 2FA-ready |
| AI / RAG | Pluggable provider (OpenAI-compatible / Anthropic / local LLM), permission-aware knowledge retrieval |
| Infra | Docker Compose (Postgres, Redis, backend, frontend) |
| Testing | JUnit 5 + Mockito (backend), Vitest (frontend) |

### Project Structure

```
hyperion/
├── frontend/                 # Next.js + TypeScript web client
│   ├── app/                  # Routes: login, (app)/dashboard, projects, sprints, roadmap,
│   │                         #   documents, chat, notifications, analytics, git, ai, automation,
│   │                         #   settings, admin
│   ├── components/           # kanban, table, calendar, timeline, sprint, docs, chat, ai, settings, ui
│   └── lib/                  # i18n dictionaries, theme system, zustand store, mock API client,
│                              #   domain types, working-hours utility (+ unit tests)
├── backend/                  # Kotlin + Spring Boot API
│   └── src/main/kotlin/com/hyperion/
│       ├── auth/ user/ organization/ workspace/ team/       # identity & multi-tenancy
│       ├── project/ task/ sprint/ roadmap/                  # core PM domain
│       ├── document/ chat/ notification/                    # collaboration
│       ├── git/ ai/ automation/                              # integrations & intelligence
│       ├── analytics(via task+sprint)/ search/ file/ activity/ admin/
│       └── config/ common/                                   # security, websocket, redis, shared code
│   └── src/main/resources/db/migration/V1__init_schema.sql   # full Postgres schema
└── docker-compose.yml         # Postgres + Redis + backend + frontend
```

### Getting Started

#### Option A — Docker Compose (recommended, runs everything)

**Requirements:** Docker and Docker Compose installed.

1. Copy the environment template and adjust values (at minimum change `JWT_SECRET`):
   ```
   cp .env.example .env
   ```
2. Start every service:
   ```
   docker compose up --build
   ```
3. Open the app:
   - Web client: `http://localhost:3000`
   - Backend API: `http://localhost:8080`
   - API docs (Swagger UI): `http://localhost:8080/swagger-ui.html`

#### Option B — Run the frontend locally (fastest way to see the UI)

**Requirements:** Node.js 20+.

1. Install dependencies:
   ```
   npm install --prefix frontend
   ```
2. Start the dev server:
   ```
   npm run dev --prefix frontend
   ```
3. Open `http://localhost:3000` — the UI runs against an in-memory mock API out of the box, so no backend is required to explore it.

#### Option C — Run the backend locally

**Requirements:** JDK 21+, PostgreSQL 16+, Redis 7+ running locally (or via `docker compose up postgres redis`).

1. Export the environment variables from `.env` (or your shell), then from `backend/`:
   ```
   ./gradlew bootRun
   ```
   (On first run, Gradle downloads its wrapper — if `gradlew` is not present, run `gradle wrapper` once with a local Gradle 8.9+ install.)
2. Flyway applies `V1__init_schema.sql` automatically on startup.
3. The API is available at `http://localhost:8080/api/v1`.

### Running Tests

```
# Frontend unit tests (Vitest)
npm run test --prefix frontend

# Frontend type-check
npm run typecheck --prefix frontend

# Backend unit tests (JUnit 5 + Mockito)
cd backend && ./gradlew test
```

### Connecting the Frontend to the Real Backend

The frontend ships with a mock API layer at `frontend/lib/api/client.ts` so the UI is usable standalone. Every function there mirrors a real backend endpoint (see the table in `backend/src/main/kotlin/.../*/**Controller.kt`) — replace the function bodies with `fetch()` calls against `NEXT_PUBLIC_API_URL` to go live; no component code needs to change.

### Working Hours Widget

Under **Settings → Working hours**, enter your organization's opening/closing time for each day of the week. HYPERION computes, live, whether you're currently open or closed and how long until the next change (e.g. *"Opens in 2h 15m"* or *"Closes in 40m"*), shown as a badge in the top bar and on the dashboard. The calculation is a pure, unit-tested function (`lib/utils/workingHours.ts`) — no external service required.

---
---

## 🇮🇷 فارسی

### معرفی

هایپریون یک فضای کاری کامل برای برنامه‌ریزی، ساخت و انتشار نرم‌افزار به‌صورت تیمی است: **سازمان ← فضای کاری ← تیم ← پروژه ← اسپرینت ← وظیفه**، به همراه مستندات، گفتگو، یکپارچه‌سازی با گیت، تحلیل و گزارش، اتوماسیون و یک مدیر پروژه هوش مصنوعی. نسخه وب شامل برد کانبان با درگ‌اند‌دراپ واقعی، نمای جدول با مرتب‌سازی و فیلتر، تقویم ماهانه، جدول زمانی گانت، نمودار برن‌داون اسپرینت، ویرایشگر مستندات به‌سبک Notion، گفتگوی تیمی به‌سبک Slack و پالت فرمان (Ctrl+K) است — همگی به‌طور کامل به سه زبان انگلیسی، فارسی (راست‌به‌چپ) و چینی بومی‌سازی شده و با پنج پوسته الهام‌گرفته از Fluent/Windows 11 عرضه می‌شوند.

### ویژگی‌های کلیدی

- **ساختار چندسطحی فضای کاری** — سازمان ← فضای کاری ← تیم ← پروژه ← اسپرینت ← وظیفه، با کنترل دسترسی مبتنی بر نقش (مالک، مدیر سیستم، مدیر، توسعه‌دهنده، طراح، عضو، بیننده).
- **مدیریت وظایف** — برد کانبان (درگ‌اند‌دراپ واقعی)، نماهای جدول، تقویم و جدول زمانی/گانت؛ زیروظیفه، وابستگی، چک‌لیست، برچسب، نظر و ارجاع به گیت.
- **اسپرینت‌ها** — برنامه‌ریزی، چرخه شروع/پایان، سرعت تیم، نمودار برن‌داون، نرخ تکمیل، پیگیری تغییر محدوده.
- **نقشه راه** — جدول زمانی بصری و قابل بزرگ‌نمایی از ابتکارات در پروژه‌های مختلف با پیشرفت و وضعیت ریسک.
- **مستندات** — ویرایشگر بلوکی به‌سبک Notion (سرتیتر، چک‌لیست، کد، callout)، موردعلاقه‌ها، تاریخچه نسخه، خلاصه‌سازی و استخراج اقدامات با هوش مصنوعی.
- **گفتگو** — کانال‌های عمومی و خصوصی، ری‌اکشن، رشته گفتگو، پیام‌های سنجاق‌شده، تحویل بلادرنگ از طریق WebSocket/STOMP.
- **اعلان‌ها** — رویدادهای تخصیص، اشاره، نظر، مهلت، اسپرینت، گیت و هوش مصنوعی، تحویل بلادرنگ و در دسترس از طریق REST برای اتصال مجدد یا موبایل.
- **یکپارچه‌سازی گیت** — مخازن متصل، پول‌ریکوئست‌ها، کامیت‌ها، وب‌هوک‌های امضاشده (تأیید HMAC)، به‌روزرسانی خودکار وظیفه هنگام merge شدن PR.
- **مدیر پروژه هوش مصنوعی** — مبتنی بر ابزار و آگاه به دسترسی: پیش از هر عملیات دارای اثر جانبی (مثلاً «ایجاد اسپرینت ۲۶ با ۸ وظیفه») یک **پیش‌نمایش عملیات** ارائه می‌دهد که باید توسط کاربر تأیید شود. به پرسش‌هایی مانند «چه وظایفی ممکن است مهلت را از دست بدهند؟» یا «چه کسی بیشترین حجم کار را دارد؟» با استفاده از داده‌های واقعی فضای کاری از طریق لایه دانش RAG پاسخ می‌دهد.
- **موتور اتوماسیون** — قوانین رویدادمحور («وقتی PR ادغام شد ← وظیفه به Review منتقل شود»، «وقتی مهلت نزدیک شد ← به مسئول اطلاع بده»)، اجرا به‌صورت ناهمزمان و خارج از رشته درخواست.
- **تحلیل و گزارش** — زمان چرخه، زمان تحویل، سرعت تیم، نمودار برن‌آپ، نرخ تأخیر و امتیاز سلامت محاسبه‌شده برای هر پروژه.
- **پنل مدیریت** — سازمان‌ها، کاربران، نقش‌ها و دسترسی‌ها، صورتحساب، مصرف هوش مصنوعی، یکپارچه‌سازی‌ها، وب‌هوک‌ها، گزارش‌های حسابرسی، پرچم‌های ویژگی، سلامت سیستم.
- **ویجت ساعات کاری** — ساعات کاری هفتگی سازمان خود را یک‌بار وارد کنید؛ هایپریون وضعیت زنده «هم‌اکنون باز / باز شدن تا ۲ ساعت و ۱۵ دقیقه دیگر» را با محاسبات واقعی تاریخ (`lib/utils/workingHours.ts`) در نوار بالا، داشبورد و تنظیمات نمایش می‌دهد.
- **بین‌المللی‌سازی** — انگلیسی، فارسی و چینی، با چیدمان صحیح راست‌به‌چپ برای فارسی و چپ‌به‌راست برای انگلیسی/چینی، مبتنی بر یک فرهنگ‌لغت مرکزی (بدون متن ثابت غیرقابل‌ترجمه).
- **پوسته‌بندی** — ویندوز ۱۱ روشن، ویندوز ۱۱ تاریک، پیش‌فرض ویندوز، قرمز (Crimson)، آبی تیره، به‌همراه تراکم فشرده/راحت، همگی برای هر مرورگر ذخیره می‌شوند.
- **پالت فرمان** — با `Ctrl/Cmd + K` به هر پروژه، وظیفه یا صفحه بروید یا عملیات سریع را اجرا کنید.

### پشته فناوری

| لایه | فناوری |
|---|---|
| فرانت‌اند وب | Next.js 14 (App Router)، React 18، TypeScript، Tailwind CSS، Framer Motion، Zustand، dnd-kit، Recharts |
| بک‌اند | Kotlin، Spring Boot 3 (Web، Security، Data JPA، WebSocket، Validation، Actuator) |
| پایگاه داده | PostgreSQL 16 (+ pgvector برای امبدینگ‌های هوش مصنوعی)، مهاجرت‌های Flyway |
| کش / بلادرنگ | Redis، STOMP روی WebSocket |
| احراز هویت | JWT (توکن دسترسی + بازخوانی)، هش رمز با BCrypt، آماده برای 2FA |
| هوش مصنوعی / RAG | پروایدر قابل‌تعویض (سازگار با OpenAI / Anthropic / مدل محلی)، بازیابی دانش آگاه از دسترسی |
| زیرساخت | Docker Compose (Postgres، Redis، بک‌اند، فرانت‌اند) |
| تست | JUnit 5 + Mockito (بک‌اند)، Vitest (فرانت‌اند) |

### شروع به کار

#### گزینه الف — Docker Compose (پیشنهادی، همه‌چیز را اجرا می‌کند)

**پیش‌نیاز:** نصب Docker و Docker Compose.

۱. فایل نمونه محیطی را کپی و مقادیر آن را تنظیم کنید (حداقل `JWT_SECRET` را تغییر دهید):
   ```
   cp .env.example .env
   ```
۲. همه سرویس‌ها را اجرا کنید:
   ```
   docker compose up --build
   ```
۳. برنامه را باز کنید:
   - نسخه وب: `http://localhost:3000`
   - API بک‌اند: `http://localhost:8080`
   - مستندات API (Swagger UI): `http://localhost:8080/swagger-ui.html`

#### گزینه ب — اجرای محلی فرانت‌اند (سریع‌ترین راه برای دیدن رابط کاربری)

**پیش‌نیاز:** Node.js نسخه ۲۰ به بالا.

۱. نصب وابستگی‌ها:
   ```
   npm install --prefix frontend
   ```
۲. اجرای سرور توسعه:
   ```
   npm run dev --prefix frontend
   ```
۳. آدرس `http://localhost:3000` را باز کنید — رابط کاربری به‌صورت پیش‌فرض با یک API آزمایشی درون‌حافظه‌ای کار می‌کند، بنابراین برای مشاهده آن نیازی به بک‌اند نیست.

#### گزینه ج — اجرای محلی بک‌اند

**پیش‌نیاز:** JDK نسخه ۲۱ به بالا، PostgreSQL نسخه ۱۶ به بالا و Redis نسخه ۷ به بالا (یا از طریق `docker compose up postgres redis`).

۱. متغیرهای محیطی فایل `.env` را export کنید، سپس از پوشه `backend/`:
   ```
   ./gradlew bootRun
   ```
   (در اولین اجرا، Gradle wrapper خود را دانلود می‌کند — اگر `gradlew` موجود نبود، یک‌بار `gradle wrapper` را با نصب محلی Gradle نسخه ۸.۹ به بالا اجرا کنید.)
۲. Flyway به‌صورت خودکار هنگام راه‌اندازی، `V1__init_schema.sql` را اعمال می‌کند.
۳. API روی آدرس `http://localhost:8080/api/v1` در دسترس است.

### اجرای تست‌ها

```
# تست‌های واحد فرانت‌اند (Vitest)
npm run test --prefix frontend

# بررسی نوع فرانت‌اند
npm run typecheck --prefix frontend

# تست‌های واحد بک‌اند (JUnit 5 + Mockito)
cd backend && ./gradlew test
```

### اتصال فرانت‌اند به بک‌اند واقعی

فرانت‌اند با یک لایه API آزمایشی در `frontend/lib/api/client.ts` عرضه می‌شود تا رابط کاربری به‌صورت مستقل قابل‌استفاده باشد. هر تابع در آنجا معادل یک Endpoint واقعی بک‌اند است (به کنترلرهای مربوطه در `backend/src/main/kotlin/.../*/**Controller.kt` مراجعه کنید) — برای اتصال واقعی، بدنه توابع را با فراخوانی `fetch()` به `NEXT_PUBLIC_API_URL` جایگزین کنید؛ نیازی به تغییر کد کامپوننت‌ها نیست.

### ویجت ساعات کاری

در مسیر **تنظیمات ← ساعات کاری**، ساعت باز و بسته شدن سازمان خود را برای هر روز هفته وارد کنید. هایپریون به‌صورت زنده مشخص می‌کند که هم‌اکنون باز است یا بسته و چه مدت تا تغییر بعدی باقی مانده (مثلاً «باز شدن تا ۲ ساعت و ۱۵ دقیقه دیگر» یا «بسته شدن تا ۴۰ دقیقه دیگر»)، و آن را به‌صورت یک نشان در نوار بالا و داشبورد نمایش می‌دهد. این محاسبه یک تابع خالص و دارای تست واحد است (`lib/utils/workingHours.ts`) و نیازی به سرویس خارجی ندارد.

---
---

## 🇨🇳 中文

### 项目概述

HYPERION 是一个面向团队的完整协作工作区，用于规划、构建和交付软件：**组织 → 工作区 → 团队 → 项目 → 冲刺 → 任务**，并在此基础上叠加了文档、聊天、Git 集成、数据分析、自动化以及一个 AI 项目经理。Web 客户端内置真实的拖拽看板、可排序/可筛选的表格视图、月历视图、甘特时间线、冲刺燃尽图、Notion 风格的文档编辑器、Slack 风格的团队聊天，以及 Ctrl+K 命令面板——所有功能均完整支持英文、波斯语（从右到左）和中文本地化，并提供五套 Fluent / Windows 11 风格主题。

### 核心功能

- **多层级工作区结构** —— 组织 → 工作区 → 团队 → 项目 → 冲刺 → 任务，基于角色的访问控制（所有者、管理员、经理、开发者、设计师、成员、访客）。
- **任务管理** —— 看板（真实拖放）、表格、日历、时间线/甘特图视图；支持子任务、依赖关系、检查清单、标签、评论和 Git 关联。
- **冲刺管理** —— 规划、开始/完成生命周期、团队速度、燃尽图、完成率、范围变更追踪。
- **路线图** —— 跨项目、可缩放的可视化时间线，展示进度与风险状态。
- **文档系统** —— Notion 风格的块编辑器（标题、检查清单、代码块、标注块），收藏、版本历史，以及 AI 总结/提取待办事项。
- **团队聊天** —— 公开与私密频道、表情回应、话题串、置顶消息，通过 WebSocket/STOMP 实现实时投递。
- **通知中心** —— 任务分配、提及、评论、截止日期、冲刺、Git 与 AI 事件通知，实时推送并提供 REST 接口以支持重连和移动端同步。
- **Git 集成** —— 已连接的代码仓库、合并请求、提交记录，带签名验证（HMAC）的 Webhook，PR 合并后自动更新关联任务状态。
- **AI 项目经理** —— 基于工具调用且具备权限感知能力：在执行任何有副作用的操作（例如"创建包含 8 个任务的 Sprint 26"）之前，会先给出**操作预览**，需人工确认后才会真正执行。可以基于 RAG 知识层中的真实工作区数据回答诸如"哪些任务可能会逾期？""谁的工作量最大？"之类的问题。
- **自动化引擎** —— 基于事件的规则（"当 PR 合并时 → 将任务移至评审阶段"、"当截止日期临近时 → 通知负责人"），在独立于请求线程的异步任务中执行。
- **数据分析** —— 周期时间、交付时间、团队速度、燃起图、逾期率，以及按项目计算的健康度评分。
- **管理面板** —— 组织、用户、角色与权限、账单、AI 用量、集成、Webhook、审计日志、功能开关、系统状态。
- **营业时间小组件** —— 只需录入一次组织每周的营业时间，HYPERION 就会基于真实的日期计算（`lib/utils/workingHours.ts`）实时显示"目前营业中 / 2小时15分钟后开门"等状态，并展示在顶部栏、仪表盘和设置页面中。
- **国际化** —— 支持英文、波斯语与中文，波斯语正确采用从右到左布局，英文/中文采用从左到右布局，所有文案均由统一的语言字典驱动（不存在无法翻译的硬编码文本）。
- **主题系统** —— Windows 11 浅色、Windows 11 深色、Windows 默认、绯红（红色）、深蓝，并支持紧凑/宽松两种显示密度，均按浏览器持久化保存。
- **命令面板** —— 按下 `Ctrl/Cmd + K` 即可跳转到任意项目、任务或页面，或触发快捷操作。

### 技术栈

| 层级 | 技术 |
|---|---|
| Web 前端 | Next.js 14（App Router）、React 18、TypeScript、Tailwind CSS、Framer Motion、Zustand、dnd-kit、Recharts |
| 后端 | Kotlin、Spring Boot 3（Web、Security、Data JPA、WebSocket、Validation、Actuator） |
| 数据库 | PostgreSQL 16（含用于 AI 向量嵌入的 pgvector）、Flyway 数据库迁移 |
| 缓存 / 实时通信 | Redis、基于 WebSocket 的 STOMP |
| 身份认证 | JWT（access + refresh 令牌）、BCrypt 密码哈希、预留两步验证（2FA）能力 |
| AI / RAG | 可插拔的模型提供方（兼容 OpenAI / Anthropic / 本地大模型），具备权限感知的知识检索 |
| 基础设施 | Docker Compose（Postgres、Redis、后端、前端） |
| 测试 | JUnit 5 + Mockito（后端）、Vitest（前端） |

### 快速开始

#### 方式 A —— 使用 Docker Compose（推荐，一键启动全部服务）

**前置条件：** 已安装 Docker 与 Docker Compose。

1. 复制环境变量模板并按需修改（至少需要修改 `JWT_SECRET`）：
   ```
   cp .env.example .env
   ```
2. 启动所有服务：
   ```
   docker compose up --build
   ```
3. 打开应用：
   - Web 客户端：`http://localhost:3000`
   - 后端 API：`http://localhost:8080`
   - API 文档（Swagger UI）：`http://localhost:8080/swagger-ui.html`

#### 方式 B —— 仅在本地运行前端（体验界面最快的方式）

**前置条件：** Node.js 20 及以上版本。

1. 安装依赖：
   ```
   npm install --prefix frontend
   ```
2. 启动开发服务器：
   ```
   npm run dev --prefix frontend
   ```
3. 打开 `http://localhost:3000` —— 前端默认使用内置的内存模拟 API 运行，因此无需后端即可直接体验完整界面。

#### 方式 C —— 在本地运行后端

**前置条件：** JDK 21 及以上版本，本地运行的 PostgreSQL 16+ 与 Redis 7+（也可通过 `docker compose up postgres redis` 启动）。

1. 导出 `.env` 中的环境变量，然后在 `backend/` 目录下执行：
   ```
   ./gradlew bootRun
   ```
   （首次运行时 Gradle 会自动下载其 wrapper；如果没有 `gradlew` 文件，请先在本地安装 Gradle 8.9 及以上版本，并执行一次 `gradle wrapper`。）
2. 启动时 Flyway 会自动应用 `V1__init_schema.sql` 数据库迁移脚本。
3. API 将运行在 `http://localhost:8080/api/v1`。

### 运行测试

```
# 前端单元测试（Vitest）
npm run test --prefix frontend

# 前端类型检查
npm run typecheck --prefix frontend

# 后端单元测试（JUnit 5 + Mockito）
cd backend && ./gradlew test
```

### 将前端连接到真实后端

前端在 `frontend/lib/api/client.ts` 中内置了一层模拟 API，使界面无需后端即可独立运行。其中的每个函数都对应一个真实的后端接口（可在 `backend/src/main/kotlin/.../*/**Controller.kt` 中查看对应的控制器）。要接入真实后端，只需将这些函数体替换为指向 `NEXT_PUBLIC_API_URL` 的 `fetch()` 请求即可，无需修改任何组件代码。

### 营业时间小组件

在**设置 → 营业时间**页面中，为每周的每一天填写组织的开门与打烊时间。HYPERION 会实时计算当前是营业还是打烊状态，以及距离下一次状态变化还有多久（例如"2小时15分钟后开门"或"40分钟后打烊"），并以徽章形式展示在顶部栏和仪表盘中。该计算逻辑是一个已编写单元测试的纯函数（`lib/utils/workingHours.ts`），不依赖任何外部服务。

---

<p align="center"><sub>HYPERION — AI-Native Project Management Operating System</sub></p>
