# SocioSports — Academies & Institutions Demo Prototype

Corrected, complete demo prototype for the SocioSports **Academies & Institutions Module (SOW v1.0)**.

**Prototype only:** static site, mock data, client-side state. No backend, database, real authentication, or real payments. Pricing is shown as **Pricing TBD** per the SOW. All statistics are computed from the visible mock dataset — nothing invented is presented as real.

## Run locally

```bash
cd sociosports-prototype
python3 -m http.server 8000
# open http://localhost:8000
```

Or open `index.html` directly in a browser (hash routing works from `file://`).

## Deploy to Vercel

This is a zero-build static site. Import the repository in Vercel with:

- Framework preset: **Other**
- Build command: *(none)*
- Output directory: `.` (root)

`vercel.json` provides clean URLs and an SPA fallback rewrite to `index.html`.

## What's included

### Athlete side
- Homepage replicated like the real sociosports.com front page and integrated with the new module: hero carousel-style banner (India's Emerging Digital Sports Ecosystem) with Join SocioSports / Explore Sports and Elite Champions Board stats card (9.5k+ Athletes, 38 Sports, 354 Medals, 127 Records, 2000–26 Years), Ecosystem Capabilities 8 audience cards, integrated Academies & Institutions section (Training Programs, Certificate Programs, Sample Sessions & Trials with live mock counts, featured programs/sessions/organisations, Register CTAs), Verified Athlete Registry / USID identity form with prototype OTP flow and Find a Sports Profile search, Our Mission, Success Stories (prototype examples) + impact strip, app download section, How It Works plus Academies & Institutions journey, Three Pillars, Core Principles, Press & Media text cards, and full real-site-style footer (Hyderabad address, contact, social, app badges, Platform/Company/Support columns). Header mirrors the real site with Discover (Apply Jobs, Participate Events, Attend Expert Sessions, Academies, Institutions, Programs & Trials), Academies & Institutions dropdown, and Business Center dropdown (Post Job, Create Event/Tournament/Campaign, List Your Academy/Institution, Organisation Dashboard, Super Admin) — every item opens a working prototype view/modal.
- Learn / Discovery with **Training Programs** (Academies) and **Certificate Programs** (Institutions) shortcuts, sample sessions, organisations, and working SOW filters (sport, location, organisation type, category, age, eligibility, fee range, free/paid, residential, session date, sort)
- Public organisation profile with tabs (Overview, Programs, Sample Sessions, Coaches/Faculty, Facilities & Gallery, Reviews, Contact)
- Program detail and sample session detail with sticky CTA sidebars
- Register for sessions with USID profile, duplicate prevention, waitlist when full
- Enquire: I'm Interested, Enquire Now, Request a Callback, Request Admission Information
- Apply for programs, My Registrations, My Applications, Notifications with preferences
- Header search by name or USID, ChampionsBoard

### Organisation side
- Academies and Institutions landing pages (correct links throughout)
- Separate 6-step Academy and Institution registration wizards with validation, Save Draft, unchecked declarations, review/public preview, Submitted for Verification screen (new organisation enters the Super Admin queue)
- Mock login with role selection
- Academy and Institution dashboards, each with: Overview (branch/campus selector, KPIs, funnel, athlete search), Profile edit + preview, Branches/Campuses, Coaches/Faculty, Sports/Facilities/Gallery, Programs, Batches, Sample Sessions, Registrations (counters, bulk actions, CSV export), Attendance, Follow-up & Conversion, Enquiries inbox (7 statuses), Applications & Admissions, Analytics & Reports (CSV export), Reviews moderation, Staff & Permissions, Notifications, Verification & Publishing (6 statuses, publish only when Verified), Upcoming Events & Trials, Subscription & Plan usage, Settings
- Super Admin verification queue: review documents, approve/verify, reject with reason, suspend/reinstate — discovery visibility updates immediately
- Subscription plans Free / Pro / Enterprise with SOW limits, Pricing TBD

### Correctness rules enforced
- Terminology: **Academies / Institutions** and **Certificate & Degree Programs** throughout, per SOW language
- Academy and Institution program categories are separate and never mixed
- Only **Verified + Published** organisations/programs/sessions appear in public discovery
- Every button, filter, search, tab, modal, and form works with mock data — no dead buttons, no alias links, no broken images (local SVG + CSS gradient banners only)
- Counts reconcile with visible rows (computed from data arrays)
- Responsive layout for mobile widths (360–430px)

## Demo flow

Academies landing → Register (6 steps) → Submitted → Login → Academy Dashboard → Programs/Batches → Sample Sessions → Registrations → Attendance → Follow-up → Enquiries → Applications → Analytics → Verification → Public Profile → Discovery → Organisation Profile → Program Detail → Enquire → Apply → My Applications → Session Detail → Register → My Registrations. Repeat for Institutions. Super Admin: queue → approve → organisation appears in Discovery.

## Files

| File | Purpose |
|---|---|
| `index.html` | Shell: real-site-style header (Discover / Academies & Institutions / Business Center dropdowns, USID search, notifications, login) and full footer |
| `styles.css` | Design system matching sociosports.com (navy, orange-gradient pills, rounded cards) |
| `js/app-1.js` … `js/app-5.js` | Mock dataset, hash router, all views, modals, actions (split for deployment upload limits; load in order) |
| `assets/logo.svg` | Local logo (no external images) |
| `vercel.json` | Static hosting config with SPA fallback |
