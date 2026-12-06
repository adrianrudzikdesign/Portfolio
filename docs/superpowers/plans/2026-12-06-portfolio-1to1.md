# Portfolio 1:1 Recreation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Recreate https://adrianrudzik.com/ (Framer) pixel-faithfully as a local static site at 1440, 810 and 390px.

**Architecture:** Plain `index.html` + `styles.css` + tiny `script.js`, no build step. Sticky 100vh header; About sections (z-index 2) slide over it. Breakpoints via media queries (≤1199 tablet, ≤809 phone).

**Tech Stack:** HTML, CSS, vanilla JS, self-hosted Inter variable font. Local git only.

**Spec:** the approved plan in chat (no separate design doc); source of truth for values is the Framer project "Adrian Rudzik Design portfolio" (ZeNUev8hjce0pMgEVtFw), read-only, and the live site.

## Global Constraints

- LOCAL ONLY: no GitHub push, no remote. Do not edit the Framer project. Do not touch the adrianrudzik.com domain or DNS.
- Colors: page `#F2F2F2`, text `#121212`, grey `#7A7A7A` ("(Scroll to explore)"), secondary `#666`, dot `#06C716`.
- Font: Inter (variable, with optical size axis → "Inter Display" look). Letter-spacing -0.04em generally; -0.03em for nav items, link row, statement.
- Links: `mailto:adrianrudzik@gmail.com`; https://www.linkedin.com/in/adrianrudzik/; https://substack.com/@adrianrudzik?r=i3623&utm_campaign=profile&utm_medium=profile-page. Email/Linkedin/Substack open in new tab (`rel="noopener"`); underline on hover.
- Copy is verbatim from the live site (see `/private/tmp/claude-501/s/605250457825/scratchpad/home.html`).
- Commits end with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.
- Out of scope: polish, new sections, DNS/Pages setup. `CNAME` file is added but not deployed.

## Review Focus

- Very wide (≥1920) and very narrow (<360) viewports: name auto-fit must not overflow or clip.
- Text zoom / long-line wrapping: statement must not overflow horizontally at 390px.
- `prefers-reduced-motion`: no scroll effects beyond native sticky.
- Keyboard: links focusable with visible focus; hover underline also on `:focus-visible`.
- JS disabled: page fully readable (name sized by CSS fallback).

---

### Task 1: Scaffold, assets, repo hygiene

**Files:**
- Create: `.gitignore`, `CNAME` (content `adrianrudzik.com`), `README.md` (3 lines: what it is, `python3 -m http.server` to preview, DNS note), `assets/logo.svg`, `assets/InterVariable.woff2`, `index.html`, `styles.css`, `script.js`

**Interfaces:**
- Produces: `assets/logo.svg` (robin logo, 50x32 viewBox as in Framer asset `wbt1IJKTcyCmu85CcfYW2L51PFs.svg`), font file referenced by `@font-face` family `"Inter"` with `font-weight: 100 900`, `font-optical-sizing: auto`.

- [ ] **Step 1:** Download the logo SVG from `https://framerusercontent.com/assets/wbt1IJKTcyCmu85CcfYW2L51PFs.svg` into `assets/logo.svg`; confirm it begins with `<svg` (`head -c 200`). If it doesn't resolve, extract the URL from the scratchpad `home.html`.
- [ ] **Step 2:** Download Inter variable woff2 (with `opsz` axis, from the official rsms/inter release or Google Fonts' `Inter[opsz,wght]`) into `assets/InterVariable.woff2`; confirm file size > 100 KB.
- [ ] **Step 3:** Create the empty-but-linked `index.html` (doctype, `lang="en"`, viewport meta, title `Adrian Rudzik`, meta description `Design that earns its place.`, og tags from live site, `<link rel=stylesheet>`, `<script defer>`), `.gitignore` (`.DS_Store`, `node_modules/`, `.env*`), and `CNAME`.
- [ ] **Step 4:** Verify: `python3 -m http.server 8000` serves `/` with 200 and `/assets/logo.svg` with `image/svg+xml`.
- [ ] **Step 5:** Commit `chore: scaffold static site`.

### Task 2: Header (hero)

**Files:** Modify `index.html`, `styles.css`, `script.js`

**Interfaces:**
- Produces: `<header class="hero">` (sticky, top 0, height 100vh, z-index 1, flex column space-between, padding-bottom 60px) containing `nav.nav`, `h1.name`, `.hero-foot`. Function `fitName(): void` in `script.js` scales `.name` font-size so the text width equals 49.26% of the row inner width (tablet/phone: use same rule with phone width 74%); CSS fallback `font-size: clamp(64px, 12vw, 180px)`.

- [ ] **Step 1:** Build nav (height 46px, padding `0 40px`, two 1fr halves; left logo 50x32; right: "● Available for new projects" with `#06C716` dot, 8px gap, 14px; "Get in touch" mailto link far right). Weight 500 name, lh 1.1, ls -0.04em.
- [ ] **Step 2:** Bottom row (padding `0 40px`, max-width 1440, gap 20px, align end): left "(Scroll to explore)" 14px `#7A7A7A` width 49.2%; right intro paragraph 16px width 41%, verbatim copy.
- [ ] **Step 3:** Implement `fitName()` with a measured span, run on load, `document.fonts.ready`, and resize.
- [ ] **Step 4:** Screenshot at 1440 next to live site; compare name width (~670px), nav positions, bottom row alignment; fix diffs.
- [ ] **Step 5:** Commit `feat: hero header`.

### Task 3: About sections and footer

**Files:** Modify `index.html`, `styles.css`

**Interfaces:**
- Consumes: `.hero` z-index 1 from Task 2.
- Produces: `section.about` (z-index 2, bg `#F2F2F2`, position relative, padding `120px 40px`, gap 120px) with statement (48px, lh 120%, ls -0.03em, verbatim), two-column note row (empty left 49.2%, right 41% `#666` 16px lh 1.5em, two paragraphs), link row (gap 20px; 14px; Email with mail icon 18x17, Linkedin and Substack with up-right arrow icons, inline SVG, 4px icon gap); `section.coming` (z-index 2, padding `140px 40px`, gap 140px, 1px hairline top border, centered 24px text width 49.17% lh 1.5em, then logo 50x32).

- [ ] **Step 1:** Add markup with verbatim copy and inline SVG icons using `currentColor`.
- [ ] **Step 2:** Style per values above; hover/focus-visible underline on all links.
- [ ] **Step 3:** Verify at 1440: scroll so About slides over the sticky hero; compare full-page screenshot to live.
- [ ] **Step 4:** Commit `feat: about and footer sections`.

### Task 4: Tablet (810) and phone (390)

**Files:** Modify `styles.css`, `index.html` (phone-only elements)

- [ ] **Step 1:** Tablet ≤1199: statement keeps 48px with line break after "startups,"; about gap 100px; right block 57.12%, closing text 86.67% 24px.
- [ ] **Step 2:** Phone ≤809: nav padding `0 10px`, logo 40x26, nav "Available" hidden and shown as an absolute badge (left 10, bottom 202); hero bottom padding 100px; name width 74%; intro shortened to "I design products that work. Not products that look like they work." (use a `.hide-phone` span) plus 24px arrow-down icon; about padding `60px 10px 80px`, gap 60px, statement 24px, link row gap 32px, single column; closing section padding `100px 20px`, text 20px, logo 40x26.
- [ ] **Step 3:** Screenshot at 810 and 390 against the live site; fix diffs.
- [ ] **Step 4:** Commit `feat: responsive tablet and phone`.

### Task 5: Verification pass

- [ ] **Step 1:** Run each Review Focus item (1920 and 340 widths, JS disabled, keyboard tab order, reduced motion) and fix failures.
- [ ] **Step 2:** Check no console errors and that all three external links and mailto match Global Constraints (`grep -n 'href=' index.html`).
- [ ] **Step 3:** Commit `chore: verification fixes` (only if changes).
