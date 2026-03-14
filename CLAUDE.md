# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Is

A single-file web app that renders a year-at-a-glance calendar poster (36×24 inches) designed to be exported as a PDF or PNG and printed at a print shop like Staples.

## How to Run

**Just open `index.html` in a browser.** No install, no build step, no dev server. All dependencies (React 18, Babel Standalone, html2pdf.js, html2canvas) are loaded from CDNs. Babel compiles the JSX inline in the browser at runtime — this avoids CORS issues with `file://` URLs.

## Architecture

Everything lives in `index.html`. A single React component `CalendarPoster` is defined inside a `<script type="text/babel">` block and immediately mounted via an IIFE.

**Key state:** `zoom`, `weekendColor`, `backgroundColor`, `dayNumberColor`, `dayNameColor`, `openPopover`, `showPdfPreview`, `isGeneratingPdf`, `isGeneratingPng`

**Layout approach:** The `.zoom-container` is literally sized `width: 36in; height: 24in` in CSS — poster scale, not screen scale. All font sizes (e.g. `110px` title, `36pt` month labels) are physical print sizes. The toolbar uses CSS `transform: scale(zoom)` to shrink the poster for screen preview.

**Calendar grid:** `renderMonth` builds each of 12 months as a `month-row` with a 3-letter uppercase label and a `days-row` of `day-cell` elements. Day offset is computed from `new Date(year, month, 1).getDay()`. Weekend cells use `mix-blend-mode: multiply` so the tint layers naturally over the user-chosen background color.

**Year is hardcoded** — both in the title display and in the days-per-month array (e.g. `[31, 28, ...]` for non-leap years). Update both when changing years.

**PDF export** (`generatePdf`): Strips the zoom transform, captures `.calendar-container` at `scale: 2` via html2canvas, saves a landscape `36in×24in` PDF.

**PNG export** (`generatePng`): Clones `.calendar-container`, positions clone off-screen at true physical size (3456×2304 px at 96 DPI), renders with transparent background via html2canvas.

**Print CSS:** `@media print` hides the toolbar and sets `@page` to `36in 24in` with zero margins — so browser print also works as an export path.

## Files

- `index.html` — the entire app (current, used)
- `Calendar Generator.jsx` — an earlier prototype, not used by `index.html`
