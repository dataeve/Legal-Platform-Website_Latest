# Legal Career Re-entry Website

Comprehensive 18-month roadmap for advocates returning to practice in Kerala (Kochi/Ernakulam), with a focus on civil trial and banking litigation.

## Overview

This static website organizes all the legal re-entry planning materials, draft templates, and Kerala-specific resources into an accessible, navigable format.

## Site Structure

### Pages

1. **`index.html`** — Landing page with overview, quick start guide, roadmap preview, and key highlights
2. **`plan.html`** — Complete 18-month plan across 5 phases (Admin, Study, Apprenticeship, Positioning, Launch)
3. **`templates.html`** — 47+ reusable draft templates organized by legal area with search functionality
4. **`resources.html`** — Study materials, Kerala legal data sources, file locations, and reading order
5. **`tracker.html`** — Progress tracking tools, weekly logs, milestones, skills checklist, outreach tracker

### Assets

- **`css/style.css`** — Complete styling with responsive design, professional colors, and print-friendly layouts
- **`js/script.js`** — Search functionality, smooth scrolling, animations, and future interactivity

## Key Features

### Template Library (47+ Drafts)

Organized across:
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

**All templates include:**
- Forum-specific guidance
- Placeholders for matter details
- Kerala-specific legal context
- Senior review reminders

### Kerala Legal Data Sources

Integrated sources across:
- **Litigation:** Kerala HC, eCourts, Indian Kanoon
- **Property:** e-Rekha (survey), Kerala Registration (encumbrance)
- **Transport:** Vahan (vehicle lookup)
- **Statutory:** Kerala e-Gazette
- **Forums:** BCK portal, DRT, NCLT, Consumer Commission

### Progress Tracking

- Phase-wise milestone tracking
- Weekly study logs
- Skills checklist (0-3 rating)
- Court observation tracker
- Apprenticeship outreach tracker
- Article publication calendar

## How to Use

### Getting Started

1. **Open `index.html` in any browser** — No server required
2. **Start with Quick Start Guide** (4 cards on homepage)
3. **Follow reading order** in Resources page
4. **Use tracker page** to monitor weekly progress

### Using Templates

1. Fill `master-variable-sheet.md` once per matter
2. Pull records from Kerala data sources (eCourts, e-Rekha, Vahan)
3. Copy template → `ClientMatter_v1.md`
4. Edit facts; delete inapplicable sections
5. **Senior review before filing**

### Workflow Integration

The website references but does not replace the source materials in:
```
legal-reentry-india/
├── 00-dashboard/
├── 01-phase-0-admin/
├── 02-phase-1-study/
├── 03-phase-2-apprenticeship/
├── 04-phase-3-positioning/
├── 05-phase-4-portfolio/
├── 06-phase-5-launch/
├── 07-reusable-drafts/         ← 47+ templates here
└── 08-data-sources/
```

All markdown files in the kit remain the working documents. This website is a **navigational layer** for easy access.

## Technical Details

### Browser Compatibility

- Modern browsers (Chrome, Firefox, Edge, Safari)
- Mobile responsive
- Print-friendly stylesheets

### No Dependencies

- Pure HTML, CSS, JavaScript
- No build process required
- No external libraries
- Works offline after initial load

### Search Functionality

- Real-time template search on `templates.html`
- Highlights matching rows
- Case-insensitive

### Future Enhancements (Optional)

- LocalStorage for progress tracking
- Printable weekly trackers
- Interactive forum picker
- Judgment log integration

## Customization

### Colors

Defined in `css/style.css`:
```css
--primary: #1e3a8a;    /* Kerala blue */
--secondary: #059669;   /* Success green */
--accent: #dc2626;      /* Alert red */
```

### Content Updates

- Edit HTML files directly
- No rebuild required
- Refresh browser to see changes

## Quick Links

- [Kerala High Court](https://hckerala.gov.in)
- [eCourts](https://ecourts.gov.in)
- [Bar Council Kerala](https://www.barcouncilkerala.org)
- [BCK Portal](https://bck.lawqube.com)
- [Indian Kanoon](https://indiankanoon.org)
- [e-Rekha](https://erekha.kerala.gov.in)

## Support

For issues or questions about the re-entry plan itself, consult:
- `legal-reentry-india/NEXT-STEPS.md`
- `legal-reentry-india/kerala-kochi-civil-banking-roadmap.md`
- `legal-reentry-india/README.md`

---

**Profile:** Advocate enrolled 2004 (Bar Council of Kerala), returning to practice after careers in journalism and technical documentation. Focus: Civil trial + banking litigation in Kochi/Ernakulam.

**Target:** 18-month roadmap to stable legal income through employment-first model, firm/panel work, or supervised solo practice in District Court, DRT Ernakulam, and Kerala HC.

**Status (May 2026):** Bar reinstated, dues paid, AIBE not required (pre-2010 enrollment). Next: CoP verification + CLE + Week 1 study.

---

**Disclaimer:** Not legal advice. All templates require senior review before filing. Verify court rules, Bar Council requirements, and jurisdictional prerequisites before relying on any material.
