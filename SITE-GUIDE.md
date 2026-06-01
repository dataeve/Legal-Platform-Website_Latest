# Legal Re-entry Website — Complete Site Guide

## What Has Been Created

A comprehensive static website organizing your entire legal re-entry journey into an accessible, navigable format. The website integrates:

- **18-month roadmap** (5 phases)
- **47+ draft templates** across 13 legal areas
- **Kerala-specific data sources** (litigation, property, transport, statutory)
- **Progress tracking tools** (weekly logs, milestones, skills checklist)
- **Study materials** (12-week schedule, subject outlines)
- **Apprenticeship guidance** (outreach tracker, interview scripts)

---

## Website Structure

### Core Pages (6)

| File | Purpose | Size | Key Features |
|------|---------|------|--------------|
| **START-HERE.html** | Launch page | 13.6 KB | Current status, immediate actions, entry points |
| **index.html** | Main dashboard | 10.4 KB | Overview, quick start, roadmap preview |
| **plan.html** | 18-month plan | 15.0 KB | All 5 phases with checkpoints |
| **templates.html** | Template library | 24.7 KB | 47+ drafts with search function |
| **resources.html** | Study & sources | 16.2 KB | Materials, data sources, file map |
| **tracker.html** | Progress tracking | 17.4 KB | Weekly logs, milestones, outreach |

### Assets

| File | Purpose | Size |
|------|---------|------|
| **css/style.css** | Complete styling | 7.5 KB |
| **js/script.js** | Search & interactivity | 6.1 KB |
| **README.md** | Documentation | 5.5 KB |
| **SITE-GUIDE.md** | This file | — |

---

## How to Use the Website

### Option 1: Quick Start (Recommended)

1. **Open `START-HERE.html` in your browser**
2. Click "📚 Start 12-Week Study" button
3. Begin Week 1 (Constitution) — 45 min daily
4. Use `tracker.html` to log progress weekly

### Option 2: Explore First

1. **Open `index.html`**
2. Navigate using the top menu bar
3. Browse templates by category
4. Read the full 18-month plan
5. Bookmark Kerala data sources

### Option 3: Template-First

1. **Open `templates.html`**
2. Use search box (e.g., type "banking" or "bail")
3. Find relevant template
4. Open source markdown file in `legal-reentry-india/07-reusable-drafts/`
5. Follow template reuse workflow

---

## Page-by-Page Guide

### START-HERE.html — Your Launch Pad

**When to use:** First time opening the site, or when you need a reset.

**What's inside:**
- Current status confirmation (Bar reinstated, AIBE N/A, etc.)
- 5 big buttons for main entry points
- This week's immediate actions (6 items)
- Website structure table
- Source materials location
- 18-month journey map
- Quick links to Kerala portals

**Best for:** Getting oriented, remembering what to do next.

---

### index.html — Main Dashboard

**When to use:** Daily check-in, overview of the entire kit.

**What's inside:**
- Hero section with profile badges
- Quick Start Guide (4 cards)
- 18-month roadmap preview (4-phase timeline)
- Template categories (47+ across 6 areas)
- Kerala practice focus (6 forums)
- Integrated data sources (5 with links)

**Best for:** Seeing the big picture, understanding scope.

---

### plan.html — 18-Month Roadmap

**When to use:** Planning your week/month, checking milestones.

**What's inside:**
- **Phase 0** — Admin closure (complete)
- **Phase 1** — 12-week study schedule (detailed subject table)
- **Phase 2** — Apprenticeship routes & weekly rhythm
- **Phase 3** — Niche positioning & brand statement
- **Phase 4** — Portfolio building (10 sample drafts table)
- **Phase 5** — Income launch models (3 options)
- Immediate next actions (this week)

**Best for:** Strategic planning, understanding what comes next.

---

### templates.html — Draft Library (47+)

**When to use:** Need a pleading, application, or petition draft.

**What's inside:**
- Search box (real-time filtering)
- How to use templates (5-step workflow)
- 13 categories:
  - Civil & Execution (5)
  - Bail (7 scenarios)
  - Constitutional Writs (5 types + general)
  - Appeals (2)
  - Banking & DRT (5)
  - Insurance (4)
  - Service Tribunals (3)
  - MACT (1)
  - Land & Agriculture (3)
  - POCSO (2)
  - Corporate (4)
  - Kerala Rent Act (1)
  - Arbitration (2)
  - Labour Court (2)
- Each template includes: Use case, forum, specific notes

**Best for:** Finding the right skeleton draft for your matter.

**Example search:**
- Type "NI 138" → filters to banking complaint + bail
- Type "habeas" → filters to writ template
- Type "partition" → filters to land suit

---

### resources.html — Study & Data Sources

**When to use:** Planning study week, looking up Kerala portal URLs.

**What's inside:**
- **Study section:**
  - 12-week schedule link
  - Subject outlines (core law + banking)
  - Daily study workflow (3-step table)
  - Materials checklist
- **Kerala data sources:**
  - Litigation (3): HC, eCourts, Indian Kanoon
  - Property (2): e-Rekha, Registration
  - Transport (1): Vahan
  - Statutory (1): Kerala e-Gazette
  - Forums (5): BCK, DRT, NCLT, Consumer, etc.
- **File locations:**
  - Workspace structure table
  - Key starting files
- **Recommended reading order:**
  - Week 1–4 sequence

**Best for:** Planning your study, pulling case records, property lookups.

---

### tracker.html — Progress Monitoring

**When to use:** End of each week (update), monthly reviews.

**What's inside:**
- Current status table (Bar, AIBE, niche, CoP)
- Plan todos → kit location mapping
- 18-month milestones (target vs. actual)
- Weekly log (sample table)
- Skills checklist (0-3 rating, 10 skills)
- Outreach tracker (apprenticeship)
- Court observation log
- Article publication tracker
- Quick actions (print & post on wall)
- Daily minimum (non-negotiable 45+45+15)

**Best for:** Accountability, seeing your progress over time.

---

## Technical Features

### Search Functionality (templates.html)

- Real-time search as you type
- Case-insensitive
- Highlights matching rows in yellow
- Hides non-matching categories

**Try:** Open `templates.html`, type "bail" in the search box.

### Responsive Design

- Works on desktop, tablet, mobile
- Navigation menu collapses on small screens
- Tables scroll horizontally if too wide
- Print-friendly (hides navigation when printing)

### No Dependencies

- Pure HTML, CSS, JavaScript
- No build process, no npm, no server
- Works offline after first load
- No external libraries (self-contained)

### Browser Compatibility

- Chrome, Firefox, Edge, Safari (modern versions)
- Internet Explorer 11+ (graceful degradation)

---

## Integration with Source Materials

The website **references** but does not replace the markdown files in:

```
c:\Users\rajith\Documents\Learn\legal-reentry-india\
```

**Workflow:**

1. **Website** → Find the template or guide you need
2. **Markdown files** → Edit, fill, customize
3. **Website tracker** → Log your progress

**Example:**

- Open `templates.html` → Search "NI 138 complaint"
- Navigate to `legal-reentry-india/07-reusable-drafts/banking-ni-138-complaint.md`
- Fill `master-variable-sheet.md` for your matter
- Copy template → `ClientName_Matter_v1.md`
- Edit facts, delete inapplicable sections
- Senior review before filing
- Log completion in `tracker.html` → Skills checklist

---

## Kerala-Specific Features

### Forums Covered (6 Primary)

1. **District Court, Ernakulam** — Civil, money suits, NI 138
2. **DRT Ernakulam** — Banking recovery, OA, SARFAESI SA
3. **Kerala High Court** — Writs, appeals, banking matters
4. **NCLT Kochi** — IBC, corporate insolvency
5. **KAT Ernakulam** — State govt service disputes
6. **MACT** — Motor accident claims

### Data Sources Integrated (10)

**Website links directly to:**

- Kerala High Court (hckerala.gov.in)
- eCourts (ecourts.gov.in)
- Indian Kanoon (indiankanoon.org)
- e-Rekha survey (erekha.kerala.gov.in)
- Kerala Registration (keralaregistration.gov.in)
- Vahan vehicle lookup (vahan.parivahan.gov.in)
- Kerala e-Gazette (egazette.kerala.gov.in)
- Bar Council Kerala (barcouncilkerala.org)
- BCK portal (bck.lawqube.com)
- DRT (drt.gov.in)

**All clickable in `resources.html` and `START-HERE.html`.**

---

## Customization (Optional)

### Change Colors

Edit `css/style.css` lines 8–12:

```css
--primary: #1e3a8a;    /* Blue (Bar Council theme) */
--secondary: #059669;   /* Green (success) */
--accent: #dc2626;      /* Red (alerts) */
```

### Add Your Progress

Edit `tracker.html` directly:
- Update "Current Status" table
- Fill weekly log rows
- Mark milestones as "Actual" completed
- Rate skills checklist 0-3

### Local Storage (Future)

JavaScript is set up to save progress in browser storage. To enable:
- Uncomment the `saveProgress()` calls in `tracker.html`
- Add form inputs for weekly log
- Progress will persist across sessions

---

## Printing & Exporting

### Print Weekly Tracker

1. Open `tracker.html`
2. Browser → Print (Ctrl+P)
3. Prints clean without navigation

### Export to PDF

1. Open any page
2. Browser → Print → Save as PDF
3. Professional layout preserved

### Share with Senior

- Send `START-HERE.html` + folder via email/Dropbox
- Recipient opens `START-HERE.html` in browser
- All pages work offline (no server needed)

---

## Troubleshooting

### "Page not styled" / CSS not loading

**Check:** Is `css/style.css` in the same folder structure?

**Fix:**
```
Legal Website/
├── index.html
├── css/
│   └── style.css       ← Must be here
└── js/
    └── script.js
```

### "Search not working" on templates page

**Check:** Is `js/script.js` loading? (Open browser console: F12)

**Fix:** Verify `js/script.js` exists and is not blocked by browser.

### "Links broken"

**Check:** All `.html` files in root folder?

**Fix:** Keep `index.html`, `plan.html`, etc. in the same directory.

---

## What's NOT in the Website

The website **does not include:**

1. ❌ Actual drafts (use markdown files in `07-reusable-drafts/`)
2. ❌ Study outlines (use files in `02-phase-1-study/subjects/`)
3. ❌ Progress tracking data (manual updates in `tracker.html` or `00-dashboard/progress-tracker.md`)
4. ❌ Judgment logs (use `judgment-reading-log.md`)
5. ❌ Apprenticeship outreach tracker (use `03-phase-2-apprenticeship/outreach-tracker.md`)

**Website = Navigation layer + Reference guide**

**Markdown files = Working documents**

---

## Quick Reference — File Sizes

| Component | Files | Total Size |
|-----------|-------|------------|
| HTML pages | 6 | ~92 KB |
| CSS | 1 | ~7.5 KB |
| JavaScript | 1 | ~6 KB |
| Documentation | 2 | ~11 KB |
| **Total** | **10** | **~117 KB** |

Extremely lightweight — loads instantly even on slow connections.

---

## Next Steps

### Immediate (This Week)

1. **Open `START-HERE.html`** → Bookmark in browser
2. **Click "Start 12-Week Study"** → Begin Week 1 (Constitution)
3. **Open `tracker.html`** → Print "Quick Actions" card, post on wall
4. **Verify CoP** → Visit https://bck.lawqube.com
5. **Court observation** → Schedule 1 day District Court + 1 day DRT

### Ongoing

- Update `tracker.html` every Friday (weekly log)
- Use `templates.html` search when you get a matter
- Check `plan.html` monthly for checkpoint milestones
- Refer to `resources.html` when pulling Kerala records

---

## Support & Updates

### Original Plan

The 18-month plan was generated as:
```
c:\Users\rajith\.cursor\plans\legal_career_re-entry_6e848ab8.plan.md
```

### Implementation Kit

All markdown files, templates, and outlines are in:
```
c:\Users\rajith\Documents\Learn\legal-reentry-india\
```

### TypeScript Data Sources

Kerala legal sources are also available programmatically in:
```
c:\Users\rajith\Documents\Learn\utils\legal-engines\dataSources.ts
```

---

## Final Checklist — Website Complete ✅

- [x] 6 HTML pages (START-HERE, index, plan, templates, resources, tracker)
- [x] CSS styling (responsive, professional, Kerala blue theme)
- [x] JavaScript (search, smooth scroll, animations)
- [x] README & SITE-GUIDE documentation
- [x] 47+ templates organized across 13 legal areas
- [x] Kerala data sources (10 portals with direct links)
- [x] Progress tracking tools (weekly logs, skills checklist, outreach)
- [x] 18-month roadmap (5 phases with milestones)
- [x] Study materials (12-week schedule, subject outlines)
- [x] Mobile responsive & print-friendly

---

## Summary

You now have a **professional, comprehensive, organized website** that:

1. ✅ Consolidates 18 months of legal re-entry planning
2. ✅ Provides 47+ reusable draft templates for Kerala practice
3. ✅ Links to all relevant Kerala legal data sources
4. ✅ Tracks your progress with weekly logs and milestones
5. ✅ Works offline, loads instantly, requires no technical setup
6. ✅ Integrates seamlessly with your markdown working files

**Start with `START-HERE.html` and follow the immediate actions (this week).**

Good luck with your legal re-entry journey! 🎯

---

**Profile:** Advocate enrolled 2004 (Bar Council of Kerala), returning to practice after careers in journalism and technical documentation.

**Focus:** Civil trial + banking litigation in Kochi/Ernakulam (District Court, DRT, NI §138, SARFAESI).

**Status (May 2026):** Bar reinstated, dues paid, AIBE N/A. Next: CoP + CLE + Week 1 study.

---

_Website created: May 29, 2026_
