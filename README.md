# Sparky Calculator — v1.6 prototype checkpoint

Updated December 31, 2026. Original mobile-first electrician toolbox, using the agreed blue, light-gray and black palette. The selected logo concept is a blue multimeter; the prototype uses a simplified rendition.

## Run

Open `index.html` in a modern browser. No dependencies, account, network connection, or build step required. This is a web prototype, not a signed Android app or Google Play release.

## Approved homepage

The owner approved the refined Organized Toolbox design on December 27, 2026. It uses a charcoal-to-blue header, multimeter mark, four category cards, large blue icons, search and functional navigation. Existing 15 calculators are preserved, including the v1.3 Wire Color Chart. v1.4 adds concise text-only three-/four-bend saddle sequence cards below the existing schematic. v1.5 adds bend-feasibility checks without changing existing marking formulas. v1.6 makes EMT size the first choice for every bend, and sets editable reference take-up and centerline radius automatically. Mark numbers retain measuring-end order; step numbers describe bending order. Three-bend starts at M2; four-bend groups two offsets. The mockup settings icon is deferred until a real settings screen exists. Home icons are from Lucide (license included).

## Current scope

- Conduit bending: two-bend offsets, 90° stub-ups, three-bend saddles, four-bend saddles; measuring-end selection, mark positions, spacing and applicable shrink/take-up allowances.
- Wire Color Chart: enter one standard circuit position, Calculate, and see both 120/208 V and 277/480 V conventional A-B-C phase colors. The chart groups positions 1–42 by phase; the lookup handles positions 1–999. Reference only; actual panel numbering and conductor identification must be verified.
- Voltage drop, wire sizing, conduit fill, box fill (scrollable standard-box selection), Ohm's law, motors, transformers, grounding and bonding, load calculations, pull-box sizing, unit conversions, material estimator and panel phase-load summary.
- Home navigation, calculate/reset, favorites, history and saved projects. Favorites, history and projects are session-only.
- No instructional videos or external dependencies.

## Before release

This is an exploratory prototype, not an approved electrical design tool. Calculation tables are partial, some calculations use simplified field approximations, and electrical code/raceway/box data and edge cases require independent validation against applicable editions, manufacturer specifications and job conditions. Test all formulas and mark geometry, verify navigation on physical devices, implement persistent storage, and prepare a native Android release or an appropriate installable web app. Do not use prototype results for live electrical work before validation.

## Smoke tests

Run `node smoke-test.cjs` (Node.js required only for testing). These tests exercise default calculations, saddle examples, all 15 navigation routes, and all 999 circuit positions for both wire-color systems, invalid inputs, chart, Calculate and Reset. Browser/physical Android testing is still pending; the installed Chromium executable is unavailable in the test environment. The test suite also checks ordered saddle sequence, symbol, selected angles, both measuring ends and no bender images; it does not certify electrical code compliance or actual bending accuracy.

## Wire color reference

Common three-phase wye color convention: [OSHA electrical standard final rule](https://www.osha.gov/laws-regs/federalregister/2007-02-14); conventional odd/even circuit numbering: [Schneider Electric panelboard reference](https://www.se.com/us/en/faqs/FA102254/). The calculator assumes positions 1 and 2 are phase A, 3 and 4 phase B, 5 and 6 phase C, repeating. Verify panel equipment labeling and actual site color scheme. No high-leg delta, split phase, alternate phasing or nonstandard numbering support.


## Bending sequence reference

The beta hand-bender sequence is based on common field methods, with reference to the [Klein conduit bender guide](https://data.kleintools.com/sites/all/product_assets/documents/instructions/klein/ConduitBenderGuide.pdf) and [IDEAL hand conduit bender guide](https://stage.idealind.com/content/dam/electrical/assets/ToolsSupplies/Electrical%20Tools/Hand%20Benders/BenderBoot/conduit-bender-guide.pdf). Manufacturer marking geometry and handling differ. The four-bend guide describes two opposing offsets, with bend-direction relationships and approximate measurement positions; no equipment-specific instruction is asserted. The actual bender and finished dimensions must be checked through supervised physical trial before relying on the results. v1.4 does not change calculation formulas.

## v1.5 bend feasibility

The selected EMT size pre-fills a nominal Greenlee Site-Rite reference centerline radius; edit to match the actual bender. For two tangent opposing circular arcs of radius R and outer angle θ, the necessary geometric rise is H_min = 2R(1 − cos θ). For a three-bend saddle, θ is half the center bend. The short straight between tangencies can be nonnegative only if required centerline rise ≥ H_min. This is a necessary ideal geometry condition, not proof of physical bender clearance. The optional minimum mark gap must be verified for the same actual bender, chosen angle, marking references and bend sequence. Enter the largest applicable tested minimum among adjacent pairs. Compare it to the shortest calculated adjacent mark gap; no universal shoe spacing is fabricated. A missing minimum remains amber (geometric condition fits; tool clearance not verified). Geometry or measured spacing failure is red and withholds operational marking steps. An entered limit met is conditional only. At an exact limit, the result remains amber. Stub-ups still use manufacturer-specific take-up and are not classified by the equal-radius offset formula. Existing field mark calculations are unchanged.

Verified reference examples: [Greenlee 841A, 3/4 EMT radius 5-1/8 in](https://www.greenlee.com/us/en/benderhand---3-4-emt--1-2-rigid-841a); [Greenlee Site-Rite instruction manual, nominal reference radius table](https://cdn.greenlee.com/resources/media?key=1adba548-f1d2-43d2-bf44-fe4b89a8b579&languageCode=en&type=document); [Klein 3-bend saddle guide, 2-inch rise and 60° center = 4-inch mark spacing](https://data.kleintools.com/sites/all/product_assets/documents/instructions/klein/ConduitBenderGuide.pdf). For 5.125-inch R and 30° returns, H_min is approximately 1.373 inches; 2-inch rise passes geometry and 4-inch gap must be evaluated against actual tool clearance. Verify with supervised practice bends; no field installation approval.

## v1.6 EMT size presets

Four common hand-bender EMT sizes are offered for every bend: 1/2 in, 3/4 in, 1 in, 1-1/4 in. Greenlee Site-Rite nominal reference deducts: 5, 6, 8, 11 in respectively, and corresponding radii 4-3/16, 5-1/8, 6-1/2, 9-5/8 in. Selecting a size updates both editable values, and clears the tested minimum mark gap so a calibration is not carried across tools. Verify the actual bender markings, and adjust take-up/radius as required; these are not universal values. The stub-up uses the entered take-up; all other marking formulas are preserved. Source: [Greenlee Site-Rite hand bender manual, specifications table](https://cdn.greenlee.com/resources/media?key=1adba548-f1d2-43d2-bf44-fe4b89a8b579&languageCode=en&type=document).
