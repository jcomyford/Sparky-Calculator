# Sparky Calculator — v1.3 prototype checkpoint

Updated December 31, 2026. Original mobile-first electrician toolbox, using the agreed blue, light-gray and black palette. The selected logo concept is a blue multimeter; the prototype uses a simplified rendition.

## Run

Open `index.html` in a modern browser. No dependencies, account, network connection, or build step required. This is a web prototype, not a signed Android app or Google Play release.

## Approved homepage

The owner approved the refined Organized Toolbox design on December 27, 2026. It uses a charcoal-to-blue header, multimeter mark, four category cards, large blue icons, search and functional navigation. Existing 14 calculators are preserved. v1.3 adds the Wire Color Chart. The mockup settings icon is deferred until a real settings screen exists. Home icons are from Lucide (license included).

## Current scope

- Conduit bending: two-bend offsets, 90° stub-ups, three-bend saddles, four-bend saddles; measuring-end selection, mark positions, spacing and applicable shrink/take-up allowances.
- Wire Color Chart: enter one standard circuit position, Calculate, and see both 120/208 V and 277/480 V conventional A-B-C phase colors. The chart groups positions 1–42 by phase; the lookup handles positions 1–999. Reference only; actual panel numbering and conductor identification must be verified.
- Voltage drop, wire sizing, conduit fill, box fill (scrollable standard-box selection), Ohm's law, motors, transformers, grounding and bonding, load calculations, pull-box sizing, unit conversions, material estimator and panel phase-load summary.
- Home navigation, calculate/reset, favorites, history and saved projects. Favorites, history and projects are session-only.
- No instructional videos or external dependencies.

## Before release

This is an exploratory prototype, not an approved electrical design tool. Calculation tables are partial, some calculations use simplified field approximations, and electrical code/raceway/box data and edge cases require independent validation against applicable editions, manufacturer specifications and job conditions. Test all formulas and mark geometry, verify navigation on physical devices, implement persistent storage, and prepare a native Android release or an appropriate installable web app. Do not use prototype results for live electrical work before validation.

## Smoke tests

Run `node smoke-test.cjs` (Node.js required only for testing). These tests exercise default calculations, saddle examples, all 15 navigation routes, and all 999 circuit positions for both wire-color systems, invalid inputs, chart, Calculate and Reset. Browser/physical Android testing is still pending; the installed Chromium executable is unavailable in the test environment. The test suite does not certify electrical code compliance.

## Wire color reference

Common three-phase wye color convention: [OSHA electrical standard final rule](https://www.osha.gov/laws-regs/federalregister/2007-02-14); conventional odd/even circuit numbering: [Schneider Electric panelboard reference](https://www.se.com/us/en/faqs/FA102254/). The calculator assumes positions 1 and 2 are phase A, 3 and 4 phase B, 5 and 6 phase C, repeating. Verify panel equipment labeling and actual site color scheme. No high-leg delta, split phase, alternate phasing or nonstandard numbering support.

