# Freelance QA — Proof Project

A public Playwright (TypeScript) suite testing the SauceDemo demo shop
(https://www.saucedemo.com) — built as the portfolio sample for Navaneeth,
Senior QA Test Engineer, 12 years in software testing.

## What it covers — 11 tests

| File | Flows |
|---|---|
| `tests/login.spec.ts` (4) | Standard login, wrong password, locked-out user, logout |
| `tests/shop.spec.ts` (4) | Price sort low→high, add to cart + badge, remove from cart, product detail matches list |
| `tests/checkout.spec.ts` (3) | Full checkout to "Thank you for your order!", missing first name blocked, cancel returns to shop |

Tests use stable `data-test` selectors, assert on what the user would see
(prices in order, badge counts, error text, confirmation page) — not on
implementation details.

## Run it

```bash
npm install
npx playwright install chromium   # browsers only, first time
npm test                          # or: npx playwright test
npm run report                    # HTML report with traces/screenshots on failure
```

## Status — read this before linking it

Built 3 Dec 2026. **Not yet run end-to-end in the workspace where it was
written** — the Chromium browser download was blocked there, so the suite
could not be executed to confirm a green run. The code is written against
SauceDemo's stable, documented selectors and flows, but run `npm test` on
your own machine first and only link it once you see 11 passing. If anything
fails, the HTML report (`npm run report`) shows the trace and screenshot.

## Why this exists

The Freelance QA Starter Pack (3 Dec 2026) left a `[ADD YOUR LINK]` gap for
a portfolio/sample suite, and client pitches ask for one. This is that link:
publish this folder to a public GitHub repo, and paste the repo URL into the
pack's profile and pitches (Pitch 1 in particular). It is a demo-shop sample —
it does not claim to be client work, and no past employer work is included.

## CI

`.github/workflows/playwright.yml` runs the suite on every push (Ubuntu,
Chromium, HTML report uploaded as an artifact). A green badge on the repo is
the proof a client actually checks.
