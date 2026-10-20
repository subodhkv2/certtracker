# CertTracker — System Graph (पूरे system का नक्शा)

> Living map of the whole CertTracker system: every node (page, feature, channel), every edge (link, flow, loop), and the status of each. Work is planned FROM this graph: find orphan nodes, broken edges, and leaking funnel steps — fix those first.
> Legend: ✅ exists & working · ⚠️ exists but weak/thin · ❌ missing · 🔗 edge (connection between nodes)
> Last mapped: 2026-10-20 (after Phase-1 offer ship + compare/subpage build)

---

## Layer 1 — Public Site Graph (54 marketing routes)

### Money nodes (highest value)
- `/` Homepage ✅ — hero → /signup, /demo, /pricing edges ✅ · Promise section ✅ (2026-10-20)
- `/pricing` ✅ — cards + comparison table + Promise ✅ · edge → checkout (in-app) ✅
- `/demo` ✅ — interactive demo; edge → /signup ✅
- `/signup` (auth) ✅

### Industry cluster (beachhead first)
- `/trucking` ✅ flagship — Compliance Pack edge ✅ · Gap Check CTA → /contact ✅
  - `/trucking/driver-qualification-file-tracking` ✅ (2026-10-20) — ✅ in-edges wired 2026-10-20 (G1)
  - `/trucking/dot-medical-card-tracking` ✅ (2026-10-20) — ⚠️ ORPHAN until G1 fix
- `/construction` ✅
  - `/construction/osha-10-card-tracking` ✅ in-edges wired 2026-10-20 (G1)
  - `/construction/forklift-certification-tracking` ✅ in-edges wired 2026-10-20 (G1)
- `/healthcare` ✅
  - `/healthcare/bls-acls-tracking` ✅ in-edges wired 2026-10-20 (G1)
- `/food-service` ✅ — ❌ no subpages
- `/hospitality` ✅ — ❌ no subpages

### Compare cluster (13 pages + hub)
- `/compare` hub ✅ — edges → all 13 compare pages ✅ (3 added 2026-10-20)
- vs methods: spreadsheets, manual-tracking, paper-records ✅
- vs categories: compliance-software, hr-software ✅
- vs products: expiration-reminder, remindax, trainual, certledge, certemy ✅
- vs trucking incumbents: **jj-keller, tenstreet, fleetworthy** ✅ (2026-10-20)
- ✅ TalentLMS + BambooHR compare pages added 2026-10-20 (15 comparisons total)

### Content cluster
- `/blog` + /blog/[slug] ✅ — ⚠️ only cluster with strong volume; internal edges blog→industry/compare are thin
- `/guides` — ✅ 5 substantive (2026-10-20): best-certification-tracking-software, dot-compliance-checklist, driver-qualification-file-checklist, new-entrant-safety-audit-guide, osha-certification-checklist-construction
  - ❌ Still missing: healthcare credentialing guide, food-handler guide
- `/certification-types` + /[slug] ✅ programmatic SEO nodes
- `/glossary` + /[term] ✅ programmatic SEO nodes
- `/resources/*` ✅ 4 lead-magnet/template pages (Excel template = lead capture ✅)
- `/tools` — compliance-calculator, expiry-checker ✅ (free-tool → signup edges)

### Trust/legal nodes
- /about, /why-certtracker, /security, /contact, /privacy, /terms, /cookies, /refund-policy ✅
- Footer edges ✅ — 4 link columns (Product/Industries/Compare/Legal); Compare column refreshed 2026-10-20 with hub + incumbent + LMS/HRIS compares

---

## Layer 2 — Product Graph (logged-in app)

### Dashboard nodes (10)
`/dashboard` · `/employees` (+/[id]) · `/certifications` · `/training` · `/compliance-matrix` · `/compliance-packs` · `/reports` (Audit Defense Mode) · `/calendar` · `/settings` · AI Cert Scanner (upload flow)

### Platform/API nodes (15 API routes; key ones)
- `/api/billing/checkout` → Paddle ✅ · `/api/webhooks/paddle` ✅
- `/api/cron/check-expirations` → email/SMS reminders ✅ (the retention engine)
- `/api/cron/trial-drip` → onboarding drip day 1/3/7/12 ✅
- `/api/scan-cert` → tesseract.js OCR ✅
- Supabase (DB + auth) ✅ · Vercel (hosting) ✅

### Product edges
- Compliance Packs → auto-creates cert types per industry ✅
- Cert Scanner → pre-fills certification form ✅
- Reports → Audit Defense PDF (Pro+ gate) ✅
- Trial → paid: Paddle checkout ✅ (edge exists; conversion across it = 0% — see Layer 3)

---

## Layer 3 — Funnel Graph (where the money leaks)

```
Visitor ──► Landing (industry/compare/home) ──► Pricing/Demo ──► Signup (trial)
  ✅            ✅                                  ✅               ✅ 17 companies
                                                                      │
Trial ──► ACTIVATION (import data + ≥1 cert + ≥5 employees) ──► Value moment (first alert/report)
  ⚠️ LEAK #1: most trials never import anything (e.g. 1 employee / 0 certs)
                                                                      │
Value ──► Paid (Paddle) ──► Retention (reminders working) ──► Expansion (more seats/tiers)
  ❌ LEAK #2: 0% trial→paid conversion all-time; only 1 paying customer ever (churned Sep 2026, refunded)
```

- **Activation definition (fixed 2026-10-20):** ≥1 real cert imported + ≥5 employees = activated. OMTM = % of trials activated within 48h.
- Concierge SOP + day-7 readiness report exist as manual edges (marketing-content/activation/) — ⚠️ not yet automated in-product.

---

## Layer 4 — Growth Loops (चक्कर)

### Loop A — SEO/content loop ⚠️ partial
Publish page → Google indexes (108 URLs, 62 indexed) → visitor → signup → (revenue) → more content.
Broken/weak edges: orphan subpages (no in-edges = weak ranking), thin guides cluster, missing incumbent compare pages (fixed 2026-10-20), no blog→subpage edges.

### Loop B — Outbound loop ⚠️ assets ready, not running
Prospect list (32 DOT carriers ✅) → founder email/LinkedIn → Gap Check/demo → trial → activation.
Edges missing: sending not started (drafts await Subodh's approval); FMCSA census full-list pull not yet done.

### Loop C — Activation loop ❌ broken at the human edge
Trial → concierge import (manual) → day-7 report → boss approval → paid.
Assets ✅ (SOP, templates, emails drafted 2026-10-20). Edge status: awaiting Subodh's approval to send first emails.

### Loop D — Proof/referral loop ❌ missing entirely
Happy customer → testimonial/case study → proof on site → higher conversion → more customers.
No node exists: zero testimonials (site honestly ships without them), no referral mechanism, no review profiles (G2/Capterra listings 0/6 submitted — copy ready, manual step pending on Subodh).

---

## Graph findings (numbered — work queue derives from these)

- **G1. Orphan subpages:** ✅ FIXED 2026-10-20 — IndustryLanding now renders a "Deep dives" link section; trucking (2), construction (2), healthcare (1) subpages all wired with in-edges from their industry pages.
- **G2. Funnel Leak #1 (activation):** trials die empty. Fix in flight: concierge SOP + 48h import promise + day-7 report (assets ready, sending awaits approval).
- **G3. Funnel Leak #2 (proof):** no testimonial/case-study node anywhere → offer's "perceived likelihood" stays near zero. Fix: first paying customer → immediate case-study node + logo strip edge into homepage/pricing.
- **G4. Directory nodes dark:** G2, Capterra, SoftwareAdvice, SourceForge, Product Hunt, AlternativeTo — copy ready, 0 submitted (manual, Subodh).
- **G5. Guides cluster thin:** ✅ FIXED 2026-10-20 — 3 guides added (DQF checklist, new-entrant safety audit, OSHA certification checklist); cluster now 5 substantive. Also fixed in the old DOT checklist guide: the removed-in-2022 'annual list of violations' item and a 24h→48h import-promise inconsistency.
- **G6. Missing compare nodes:** ✅ FIXED 2026-10-20 — /compare/talentlms + /compare/bamboohr live; hub now lists 15 comparisons.
- **G7. Footer underused:** ✅ FIXED 2026-10-20 — footer already had columns (an earlier grep missed them); Compare column was stale (methods only) — now carries the hub + J.J. Keller/Tenstreet/Fleetworthy/TalentLMS/BambooHR; Product column gained Guides + Free Tools.
- **G8. Blog → money-page edges thin:** ⚠️ PARTIAL 2026-10-20 — relatedLinks on 5 posts (avoid-dot-fines, survive-dot-audit, cdl-compliance-guide, check-cdl-status, osha-requirements) now edge into the trucking subpages, OSHA-10 subpage, and the J.J. Keller compare. Remaining: healthcare/food-service posts → their subpages/compare pages.
- **G9. Referral edge absent:** no in-product "invite/refer" node; post-activation is the natural place (after first value moment).
- **G10. Data staleness risk:** penalty figures rotted site-wide once ($16,864 → fixed 2026-10-20: $19,246 / $1,584-per-day). Add a yearly "facts audit" pass over money/stat claims.

---

## How work runs on this graph (the loop)

1. **Map** — this file is the state. Every ship updates node/edge status here.
2. **Find** — pick the highest-value broken edge/orphan node (funnel leaks > orphan pages > missing nodes).
3. **Fix** — build → local verify (tsc/lint/tests/build) → one batched push → live verify.
4. **Re-map** — update this graph with what changed; the next fix is read off the new graph.
