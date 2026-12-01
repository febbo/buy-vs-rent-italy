# Technical guide — Rent vs Buy Calculator Italy

🇮🇹 [Leggi in italiano](guida-tecnica.md)

This guide describes the code, how the calculator works, the development
commands and how the project is published.

## 1. What the app is

A single static web page, in Italian, that compares the estimated net cost of
buying a first home with the cost of renting it for a number of years chosen by
the user.

- **Frontend:** React 18 and TypeScript.
- **Development and build:** Vite. There is no application server: the build
  outputs static files only (HTML, CSS, JS).
- **Styling:** Tailwind CSS, CSS variables and accessible components based on
  Radix UI (shadcn/ui style).
- **Data:** no database and no API. Inputs and theme are stored in the
  browser's `localStorage`.
- **Calculations:** run locally in the browser.

## 2. Project structure

```text
client/
  index.html                 Vite entry HTML document
  src/
    main.tsx                 Mounts React and imports the styles
    App.tsx                  Theme and tooltip providers, mounts the page
    index.css                Global styles, themes and CSS tokens
    pages/
      calculator.tsx         Calculator page and input state
    components/
      buying-inputs.tsx      Inputs and summaries for buying
      renting-inputs.tsx     Inputs for renting and investments
      slider-input.tsx       Reusable slider with ticks and formatting
      breakdown-view.tsx     Cost comparison and breakdown
      kpi-banner.tsx         Highlighted headline result
      info-tooltip.tsx       Info tooltips
      theme-provider.tsx     Theme state and persistence
      theme-toggle.tsx       Theme switch control
      ui/                    UI primitives (button, card, label, popover,
                             progress, select, slider, tabs, tooltip)
    lib/
      calculations.ts        Mortgage, buying, renting and comparison formulas
      currency.ts            Formatting and parsing of amounts and percentages
      utils.ts               Shared utilities, including CSS class helpers
shared/
  schema.ts                  Types, default values, Zod schema and tooltip texts
docs/
  technical-guide.md         This guide
  guida-tecnica.md           This guide, in Italian
```

### Main configuration files

- `package.json`: dependencies and npm scripts.
- `package-lock.json`: resolved dependency versions.
- `vite.config.ts`: plugins, aliases, base path and build output (`dist/`).
- `tsconfig.json`: type checking and TypeScript aliases.
- `tailwind.config.ts` and `postcss.config.js`: styling configuration.
- `components.json`: settings for adding shadcn/ui components.
- `design_guidelines.md`: design guidelines.
- `.github/workflows/deploy.yml`: GitHub Pages deployment.

## 3. How the calculator works

### UI flow

1. `main.tsx` creates the React root and loads `index.css`.
2. `App.tsx` mounts the theme and tooltip providers and the calculator page.
3. `pages/calculator.tsx` loads the default inputs or those saved in the
   browser, updates the state and calls `calculateRentVsBuy`.
4. `BuyingInputs` and `RentingInputs` collect the scenario through sliders,
   selects and reset controls.
5. `BreakdownView` and `KpiBanner` show the comparison and the detailed
   results.

### Calculation model

`client/src/lib/calculations.ts` contains the calculation functions:

- monthly mortgage payment and amortization schedule;
- down payment, taxes and purchase costs, with different amounts for a private
  seller, a builder selling a new home and a company selling an existing home;
- insurance, condominium fees and maintenance reserve;
- assumed property appreciation, selling costs and remaining mortgage balance;
- total rent with yearly increase, agency fee and security deposit;
- hypothetical investment value and capital gains tax set by the user;
- net cost comparison and yearly breakdown;
- break-even year search, up to 30 years.

`shared/schema.ts` defines the `CalculatorInput` type, the default values, the
descriptive limits of the Zod schema, the result types and the info texts.

The tax and financial assumptions are configurable simplifications. For
example, the model assumes a first-home (*prima casa*) purchase and the related
IMU property tax exemption; it does not cover every legal exception, municipal
rule or personal situation. Updating the rules means checking the formulas in
`calculations.ts`, the explanations and values in `shared/schema.ts`, and the
summaries shown in the UI.

### Data stored in the browser

- Inputs are stored under the `italy-rent-vs-buy-inputs` key.
- The theme is stored under the `italy-calculator-theme` key.
- Storage is local to the browser and the origin (domain/protocol/port):
  settings do not carry over to a different domain.

## 4. Available commands

| Command | Purpose |
| --- | --- |
| `npm ci` | Install dependencies exactly from the lockfile |
| `npm run dev` | Start the Vite dev server at `http://localhost:5000` |
| `npm run check` | Run the TypeScript type check |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the `dist/` build locally to try it |

Requirements: Node.js 20 or later.

## 5. Publishing

The `dist/` folder produced by `npm run build` is a static site.

The site is published to GitHub Pages
(<https://febbo.github.io/buy-vs-rent-italy/>) by the
`.github/workflows/deploy.yml` workflow. On every push to `main` (or when run
manually from GitHub → Actions) it installs the dependencies, runs the type
check, builds the site and publishes `dist/`.

One-time setup on GitHub: **Settings → Pages → Source: GitHub Actions**. On the
free plan the repository must be public.

Because the site is served from the `/buy-vs-rent-italy/` sub-path,
`vite.config.ts` sets `base: "/buy-vs-rent-italy/"` for `build` and `preview`,
while `npm run dev` stays on the root `/`. If the repository is renamed or a
custom domain is used, update `base` accordingly (with a custom domain it must
be `"/"`).

The app has a single page, so no route fallback is needed.

## 6. Styling and dependencies

- The `@/` and `@shared/` aliases are defined in Vite and TypeScript; `@/`
  points to `client/src` and `@shared/` to `shared`.
- `index.css` holds the light/dark theme tokens and the global styles.
- Components in `components/ui` are shared: changing them affects every part
  of the UI that uses them. New ones can be added with the shadcn/ui CLI, which
  reads `components.json`, along with the matching Radix package.

## 7. Project origin

The project started on Replit from a full-stack template (Express,
Drizzle/PostgreSQL, sessions). The server, the database configuration, the
Replit plugins and the unused UI components were removed because the
calculator runs entirely in the browser.

## 8. Limitations and disclaimer

Results depend on the values entered and on the simplifications of the model.
They are not financial, tax, legal or real estate advice. Before relying on the
estimates, check taxes, local charges, mortgage terms and return assumptions
with a professional.
