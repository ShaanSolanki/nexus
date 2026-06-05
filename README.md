# NEXUS — AI Business Process Automation Platform

A production-grade platform that eliminates manual data entry from document-heavy business workflows. Upload an invoice or PO, and NEXUS automatically extracts every field using AI, routes the data through configurable workflows, generates reports, and dispatches WhatsApp or email notifications — all without human intervention.

---

## Screenshots

### Dashboard — live operational overview
![Dashboard](screenshots/01-dashboard.png)

### Documents — full document library with AI confidence meters
![Documents](screenshots/02-documents.png)

### Extractions — review and approve AI-extracted data
![Extractions](screenshots/03-extractions.png)

### Reports — generate and schedule business reports
![Reports](screenshots/04-reports.png)

### Workflows — visual automation builder
![Workflows](screenshots/05-workflows.png)

### Job Queue — real-time background task monitor
![Jobs](screenshots/06-jobs.png)

### Notifications — WhatsApp and email dispatch log
![Notifications](screenshots/07-notifications.png)

### Settings — org config, team, integrations, API keys
![Settings](screenshots/08-settings.png)

### Dark mode
![Dark mode](screenshots/09-dark-mode.png)

---

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| Framework | Next.js 15 (App Router) | Server components, file-based routing, API routes |
| Language | TypeScript | End-to-end type safety |
| Styling | Tailwind CSS v4 + CSS custom properties | Zero-runtime design tokens, oklch color space |
| Fonts | DM Sans + DM Mono | Editorial, professional, no licensing issues |
| Client state | Zustand | Lightweight, no boilerplate |
| Server state | TanStack Query v5 | Caching, background refetch, optimistic updates |
| Forms | React Hook Form + Zod | Type-safe validation without re-renders |
| Charts | Recharts | Composable, no canvas footprint |
| Auth | Firebase Auth + custom claims | RBAC without a separate auth server |
| Database | Firestore | Real-time, serverless, scales to zero |
| File storage | Firebase Storage | Integrated with Firestore security rules |
| AI extraction | Google Gemini 2.0 Flash | Multimodal (PDF + image), structured JSON output |
| Email | Resend | Developer-first, reliable deliverability |
| WhatsApp | Twilio WhatsApp Business API | Production-grade messaging |
| Background jobs | Firebase Cloud Functions v2 | Triggered on Firestore writes, no server to manage |

---

## How It Works — End-to-End Pipeline

```
User uploads file
      │
      ▼
Firebase Storage  ←── file stored, virus-safe URL generated
      │
      ▼ (Storage trigger)
Cloud Function: extract()
      │  ├─ Download file from Storage
      │  ├─ Send to Gemini 2.0 Flash with structured output schema
      │  └─ Write extracted fields to Firestore /extractions/{id}
      │
      ▼ (Firestore write trigger)
Cloud Function: runWorkflows()
      │  ├─ Check all active workflows against document type + extracted data
      │  ├─ If conditions match → execute actions in sequence
      │  │     ├─ Send email via Resend
      │  │     ├─ Send WhatsApp via Twilio
      │  │     └─ Generate report
      │  └─ Write job logs to Firestore /jobs/{id}
      │
      ▼
NEXUS dashboard updates in real time via Firestore listeners
```

---

## Functionality — Detailed Breakdown

### 1. Dashboard `/dashboard`

The command center. Everything visible at a glance.

**Stat cards**
Four KPI tiles at the top. Each shows a number in DM Mono at 26px, a label, and either a delta (up/down trend vs. yesterday) or a contextual sub-label.
- *Total Documents* — cumulative count of every file ever uploaded to the org.
- *Avg. Accuracy* — mean AI confidence score across all extractions this month. Below 80% triggers an ops alert.
- *Reports Generated* — how many reports were produced this calendar month.
- *Pending Review* — count of extractions sitting in the review queue waiting for operator approval. This tile uses the amber warning color when non-zero.

**Recent Activity feed**
Reverse-chronological event log. Every significant event writes a record: upload, extraction complete, extraction failed, workflow triggered, notification sent, report generated, operator approved. Each row shows the document name (or event name), a status badge, and a relative timestamp ("5m ago"). Clicking "View all" goes to the full job history.

**Quick Actions**
Four action shortcuts in the right column — Upload Document, Generate Report, Send Notification, View Job Queue. These are the four highest-frequency tasks for an operator so they're always one click away from anywhere in the app.

**Charts**
- *Documents Processed* — Recharts `BarChart` showing upload volume per day for the last 30 days. Bars are ink-colored (not blue).
- *Extraction Accuracy* — Recharts `LineChart` showing the 30-day rolling accuracy trend. Lets you spot drops caused by a new document format or a degraded AI response.

---

### 2. Documents `/documents`

Every file the organization has ever uploaded, in one searchable table.

**Upload flow**
Clicking Upload opens a dialog. The user selects a PDF, JPG, or PNG. The file is sent to a Next.js API route (`/api/documents/upload`) which:
1. Validates file type and size (max 20 MB).
2. Uploads to Firebase Storage under `orgs/{orgId}/documents/{docId}`.
3. Creates a Firestore document in `/documents/{docId}` with status `uploaded`.
4. Returns the document ID. The Cloud Function `onDocumentCreate` fires automatically and begins extraction.

**Data table columns**
- Checkbox — select for bulk actions.
- File — filename (truncated at 40 chars) + vendor name beneath it.
- Type — colored badge: Invoice (terracotta), PO (gray), Receipt (green), Contract (green).
- Status — animated badge showing the current pipeline stage.
- Size — human-readable file size (KB / MB).
- Accuracy — 3 px confidence bar colored green/amber/red + percentage in mono. Only shows after extraction completes.
- Uploaded — relative timestamp in mono.

**Status progression**
`Uploaded` → `Queued` → `Processing` (animated) → `Extracted` → `Needs Review` (if confidence < threshold) or `Approved`.
`Failed` can occur at any stage if the AI returns an error or the file is unreadable.

**Row hover actions**
- Eye — preview the original file in a modal.
- Sparkles — manually re-trigger extraction (useful after a failed attempt).
- MoreHorizontal — dropdown: rename, download original, delete.

**Bulk actions**
Selecting multiple rows reveals an Export (CSV) and Delete button above the table.

**Search**
Live client-side filter on filename and vendor. No debounce needed since the dataset is paginated.

---

### 3. Extractions `/extractions`

The quality-control layer. Every AI extraction lands here for operators to verify before data flows downstream.

**Why this page exists**
AI extraction isn't perfect. Confidence scores below a configurable threshold (default 80%) mean the model wasn't sure about one or more fields. An operator needs to see the extracted fields, compare them against the original document, and either approve or correct them.

**Review banner**
When any extraction is in `review` status, an amber banner appears at the top of the page with the count. Clicking Review scrolls to or filters to those rows. This ensures operators never miss flagged items.

**Table columns**
- Document — filename + date extracted below.
- Type — abbreviated chip (Inv / PO / Rcpt).
- Vendor — extracted vendor name.
- Amount — the primary monetary value from the document, formatted in mono with two decimal places.
- Confidence — color-coded bar matching the Documents page meter.
- Status — StatusBadge.
- Extracted — relative timestamp + a checkmark icon for approved rows.

**Needs Review highlight**
Rows in `review` status get a 2 px amber left border so they visually stand out from the rest of the list. An inline "Approve" button on the row lets an operator mark it correct without opening a detail view.

**Row detail (expanded)**
Clicking a row expands it to show:
- All extracted fields in a key-value grid: invoice number, issue date, due date, line items (description, quantity, unit price), subtotal, tax, total, payment terms.
- The original document preview alongside so the operator can visually verify each field.
- Edit fields inline if a value is wrong, then click Save & Approve.

---

### 4. Reports `/reports`

Turn extracted data into formatted business reports on demand or on a schedule.

**Generate Report flow**
1. Click Generate Report.
2. Choose type: Invoice Summary, PO Summary, Vendor Spend Analysis, or Custom.
3. Set date range filter.
4. Set document type filter (all / invoice / PO / receipt).
5. Choose format: PDF, CSV, or XLSX.
6. Gemini aggregates the matching extractions (totals, averages, breakdowns by vendor) and produces the file.
7. The report record is saved to Firestore `/reports/{id}` and the file to Firebase Storage.

**Reports table**
Name, type, date range it covers, number of documents included, file size, generated timestamp, Download button.

**Scheduled reports**
Click the dashed "Schedule a Report" CTA (or the Schedule option on any existing report) to configure a recurring run:
- Frequency: daily, weekly, or monthly (1st of month).
- Time of day.
- Auto-email recipients list.
On each trigger date, a Cloud Function generates the report and emails it to all recipients via Resend.

---

### 5. Workflows `/workflows`

The automation engine. Rules that connect document events to real-world actions.

**What a workflow is**
A workflow has one trigger and one or more actions, with optional conditions between them.

**Trigger types**
- Document uploaded
- Extraction completed
- Extraction needs review
- Amount exceeds threshold (e.g. > $5,000)
- Schedule (cron — e.g. 1st of month at 09:00)

**Condition operators**
- Document type equals / not equals
- Vendor name contains
- Extracted amount greater than / less than
- Confidence score below threshold

**Action types**
- Send email (via Resend) to one or more addresses
- Send WhatsApp message (via Twilio) to one or more numbers
- Generate report
- Tag document with a label
- Trigger another workflow

**Built-in example workflows**
1. *Invoice Auto-Process* — fires on every invoice upload, extracts data, emails the finance team.
2. *High-Value PO Alert* — fires when a PO is extracted with amount > $5,000, sends a WhatsApp to the manager.
3. *Review Queue Notifier* — fires when an extraction is flagged for review, emails the ops team.
4. *Monthly Report Scheduler* — fires on the 1st of each month at 09:00, generates a PDF summary, emails accounting.

**Visual flow diagram**
Each workflow card shows the trigger and actions as pill chips connected by arrows so you can understand the automation without opening the editor.

**Active / Paused**
Toggle a workflow on or off instantly. Paused workflows are skipped by the Cloud Function even if their trigger fires. The card is rendered at 55% opacity to make inactive automations visually distinct.

---

### 6. Job Queue `/jobs`

Every background task the platform has run or is currently running.

**Why this exists**
Extraction, report generation, and notification dispatch all happen asynchronously in Cloud Functions. The job queue gives operators visibility into what's happening, what's stuck, and what failed — without needing Firebase Console access.

**Live indicator**
A pulsing green dot next to "live" confirms the queue is being polled. The page auto-refreshes job statuses via a Firestore real-time listener.

**Table columns**
- Job ID — a unique mono ID (e.g. `job_x9f2k`) that maps to the Firestore record.
- Type — Extract / Report / Notify colored badge.
- Document — the file or report name the job is working on.
- Status — StatusBadge with the same statuses as elsewhere.
- Progress — for in-progress jobs: a 3 px bar + percentage. For completed jobs: elapsed seconds (e.g. `4.2s`).
- Started — relative timestamp.
- Actions — Retry (for failed jobs), Cancel (for queued jobs), Expand (for all jobs, shows full Cloud Function log output).

**Retry logic**
Failed jobs can be retried with one click. The retry creates a new job record and re-invokes the Cloud Function with the same input. The original failed record is preserved for audit purposes.

---

### 7. Notifications `/notifications`

Full log of every outbound message the platform has sent, plus a manual send tool.

**Summary strip**
Three stat tiles showing today's totals: all channels combined, WhatsApp only, Email only. Useful for quickly checking that automated notifications are firing as expected.

**Log table**
Every notification ever sent by the platform appears here:
- Channel icon well — green for WhatsApp, neutral for email.
- Recipient — email address or phone number.
- Message — truncated preview of the message body.
- Source — which workflow triggered it, or "Manual" if sent from this page.
- Status — Delivered (green tick), Sent/Pending (clock), Failed (red X), Bounced (amber).
- Sent at — relative timestamp in mono.

**Manual send**
The Send button opens a form: choose channel (Email or WhatsApp), enter recipient, enter message body, send. Useful for one-off alerts or testing integrations without building a workflow.

**Delivery statuses in detail**
- *Delivered* — the recipient's device/server confirmed receipt (WhatsApp delivery receipt, or Resend webhook confirmed open/delivery).
- *Sent* — dispatched to the provider but no delivery confirmation yet.
- *Failed* — the provider returned an error (invalid number, blocked, API key expired). The error message is stored and visible on row expand.
- *Bounced* — email bounced (invalid address or full mailbox). The address is automatically suppressed from future sends.

---

### 8. Settings `/settings`

Organization-wide configuration. Only Admins can access this page.

**Organization**
- Name — displayed in the sidebar and on report headers.
- Timezone — used for scheduling reports and formatting timestamps consistently.
- Default document language — passed to Gemini as a hint for OCR accuracy on non-English documents.

**Team Members**
Full list of everyone in the organization. Three roles:

| Role | What they can do |
|---|---|
| Admin | Everything — manage members, settings, integrations, delete data |
| Operator | Upload documents, approve extractions, trigger workflows, send notifications |
| Viewer | Read-only access to all data. Cannot modify anything. |

Invite by email — sends a Resend email with a Firebase Auth invite link. Remove instantly revokes access.

**Integrations**
Connect external services that power the notification and import features:
- *Twilio* — enter Account SID, Auth Token, and WhatsApp sender number. NEXUS validates the credentials before saving.
- *Resend* — enter API key. Validated by sending a test email to the admin.
- *Google Drive* — OAuth connection. Lets users import documents directly from Drive folders instead of uploading manually.
- *Slack* — OAuth connection. Adds a Slack action type to workflows so notifications can go to Slack channels too.

**API Keys**
NEXUS exposes a REST API so that external systems (ERPs, accounting software) can push documents programmatically. API keys are created here, masked in the UI, and can be revoked at any time. Each key is scoped to the organization and respects the same RBAC rules as UI users.

---

## Design System

Warm paper-and-ink palette — no blue anywhere. Colors use the oklch color space for perceptually uniform rendering across monitors.

| Token | Light value | Dark value | Role |
|---|---|---|---|
| `--paper` | `oklch(97.5% 0.008 75)` | `oklch(13% 0.010 65)` | Page background |
| `--surface` | `oklch(99.5% 0.004 75)` | `oklch(20% 0.012 65)` | Card / panel background |
| `--ink` | `oklch(15% 0.010 65)` | `oklch(95% 0.008 75)` | Headings, primary text |
| `--muted` | `oklch(55% 0.012 65)` | `oklch(57% 0.010 65)` | Labels, secondary text |
| `--accent` | `oklch(52% 0.17 33)` | `oklch(63% 0.17 33)` | Terracotta — buttons, active states |
| `--hairline` | `oklch(87.5% 0.012 75)` | `oklch(28% 0.012 65)` | Borders, dividers |

Theme toggles via the moon/sun icon in the top-right corner. The choice is saved to `localStorage` and applied on first paint to avoid flash-of-wrong-theme.

---

## Project Structure

```
nexus/
  src/
    app/
      (app)/                        # Route group — authenticated shell
        layout.tsx                  # Sidebar + Topbar + <main> wrapper
        dashboard/page.tsx
        documents/page.tsx
        extractions/page.tsx
        reports/page.tsx
        workflows/page.tsx
        jobs/page.tsx
        notifications/page.tsx
        settings/page.tsx
      layout.tsx                    # Root layout — fonts, <html> attrs
      globals.css                   # Design tokens, typography, animations
      page.tsx                      # / → /dashboard redirect
    components/
      layout/
        sidebar.tsx                 # Collapsible nav (220 px ↔ 52 px)
        topbar.tsx                  # Search, theme toggle, avatar
      ui/
        button.tsx                  # CVA variants: primary secondary ghost accent destructive
        badge.tsx                   # StatusBadge + Badge — matte warm colors
        input.tsx                   # Input with optional prefix icon and label
        theme-toggle.tsx            # Moon/Sun, localStorage + system preference
      dashboard/
        stat-card.tsx
        activity-feed.tsx
        quick-actions.tsx
        docs-chart.tsx              # Recharts bar + line charts
    lib/
      utils.ts                      # cn  formatBytes  formatCurrency  formatRelativeTime  getInitials
  screenshots/                      # UI screenshots for README
  .env.local.example                # Copy → .env.local and fill in keys
  README.md
```

---

## Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.local.example .env.local
# Open .env.local and fill in every key (see comments in the file)

# 3. Start the dev server
npm run dev
# → http://localhost:3000
```

### Getting each key

| Key group | Where to get it |
|---|---|
| `NEXT_PUBLIC_FIREBASE_*` | Firebase Console → Project Settings → Your apps → Web app |
| `FIREBASE_ADMIN_*` | Firebase Console → Project Settings → Service accounts → Generate new private key |
| `GEMINI_API_KEY` | Google AI Studio → Get API key |
| `TWILIO_*` | Twilio Console → Account Info |
| `RESEND_API_KEY` | Resend Dashboard → API Keys |

> `.env.local` is listed in `.gitignore` and must never be committed. Use `.env.local.example` as the committed reference.

---

## Security

- All Firebase Admin SDK calls are server-side only (API routes / Cloud Functions). The private key never reaches the browser.
- Firestore Security Rules enforce org-level data isolation — users can only read/write documents belonging to their organization.
- File uploads are validated server-side (type, size) before reaching Firebase Storage.
- API keys are hashed before storage. The plain-text key is only shown once on creation.
- Role-based access is enforced via Firebase Auth custom claims checked on both the client and server.
