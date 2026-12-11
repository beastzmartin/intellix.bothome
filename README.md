# IntellixBot homepage

A standalone Next.js 14 public homepage for IntellixBot. All product demonstrations work from local fixtures. Sign-in, registration, activation, pricing, help and legal links navigate to the application at `https://dash.intellix.bot` only when followed.

## Run and build

Use Node 22.18 or newer for the built-in TypeScript test runner. Work from `web-frontend/`.

```sh
npm ci
npm run dev
```

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

Publish the contents of `web-frontend/out/` at the root of any static host. The build command is `npm run build` with `web-frontend` as the project directory. To inspect the production export locally, run `npm start` from that directory with Python 3 available.

## Engineering handover

| Location | Responsibility |
| --- | --- |
| `web-frontend/src/app/` | Static homepage, metadata, content, Graphite theme tokens, responsive layouts and local fonts |
| `src/components/public/home/model.ts` | Workspace fixtures, typed reducer, approval sequence, shift clock, payroll arithmetic and reversible nine-step workflow |
| `Demo.tsx`, `analytics.ts`, `config.ts` | Shared context, keyboard-accessible controls, reporting selectors and production navigation destinations |
| `Hero.tsx`, `Navigation.tsx`, `Workspace.tsx` | Interactive architecture diagram, navigation, workspace switcher, command palette, activity and dashboard |
| `Work.tsx`, `EvidenceGraphic.tsx`, `People.tsx` | Five task views, evidence review, attendance verification, HR workflows and sample payslips |
| `Intelligence.tsx`, `Insights.tsx`, `Governance.tsx` | Multilingual task drafts, ideas, automation, MCP inspector, reports, field routes, client view and permissions explorer |
| `Journey.tsx`, `Pricing.tsx` | Connected handover, six industry examples, synchronized mobile/desktop views and billing configuration |
| `web-frontend/tests/`, `web-frontend/scripts/` | State-transition regression tests and source isolation checks |

The reference application was inspected at `beastzmartin/intellixbot@b47d997`. This repository uses its existing font assets, tokens, route paths and pinned frontend stack. Runtime code imports no reference-app auth, session, realtime, payment, database or site-settings providers. The production page also sets a `connect-src 'none'` content security policy. Static assets are served locally. The theme preference is the only locally persisted demo preference. A validated referral code can be forwarded when a visitor follows an account link.

Each workspace retains its own tasks, evidence, attendance, approvals, logs and payroll state in memory. Reloading or resetting starts a new demo. Chart summaries and the CSV export read the same local series. Optional modules load on demand. Native dialogs support keyboard focus restoration, tabs support arrow-key navigation, and playback pauses when its panel is offscreen.

### Scope of the simulation

All employee names, site tracks, submissions, payslips, budgets and operating figures are examples. Approvals illustrate product behavior. They do not implement a security boundary. AI drafts come from four predefined transcripts. Field playback preserves gaps in the sample data. CSV download is functional. PDF, XLSX, scheduled delivery, external integrations and payment processing are product previews. No camera, microphone, geolocation, payment information or credentials are requested.

The hosted application determines actual prices, registration availability, enabled modules and access policies. No certification, official price or uptime guarantee is asserted here. The public homepage hostname has not been supplied, so the page omits a canonical URL.

The standalone lint command checks unused TypeScript bindings and frontend isolation rules. The reference frontend's interactive `next lint` setup had no configured ESLint dependency; no ESLint packages were added.

## Verification results

- Strict typecheck, unused-binding lint, and frontend-isolation lint passed.
- All 12 state-transition regression tests passed.
- The production build exported a static homepage. Next.js reported 111 kB of first-load JavaScript. The demos load additional code when selected.
- All 29 browser checks passed against the production export, covering twelve module panels, keyboard dismissal, both themes, the nine-stage handover, client-safe views, shared mobile/desktop state, and the absence of external resource requests during the run.
- Page widths of 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 px passed horizontal-overflow checks. All twelve module panels were also checked at 320 px.
- Lighthouse scores, field Core Web Vitals and assistive-technology certification were not measured.

To repeat the browser checks locally after building, copy `tests/browser-checks.html` to `out/browser-checks.html`, run `npm start`, then open `http://localhost:3000/browser-checks.html`. Keep that verification page outside the published site.
