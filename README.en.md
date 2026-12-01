# Rent vs Buy Calculator — Italy

🇮🇹 [Leggi in italiano](README.md)

**Live site:** <https://febbo.github.io/buy-vs-rent-italy/>

A web calculator that helps you figure out whether it makes more sense to
**buy a home or keep renting** in Italy. Move the sliders and the result
updates instantly: how much each option costs over the chosen period and which
one saves you money.

Everything runs in the browser: no account, no server, no data sent anywhere.
The interface is in Italian, since it models Italian taxes and purchase costs.

## What it takes into account

**Buying**
- Mortgage: down payment, interest rate, term, monthly payment and
  amortization schedule
- Purchase taxes with the **prima casa** (first-home) relief, depending on
  whether the seller is a private individual, a builder selling a new home or a
  company selling an existing one
- Notary, real estate agency, bank processing fee, appraisal and the mortgage
  substitute tax (*imposta sostitutiva*)
- Optional initial renovation
- Condominium fees, insurance and maintenance (IMU property tax is exempt for a
  first home)
- Property appreciation, selling costs and remaining mortgage balance at the
  end of the period

**Renting**
- Monthly rent with yearly increase
- Security deposit and agency fee
- Hypothetical return from investing the down payment and the monthly cost
  difference, net of capital gains tax

**Result**
- Net cost of each option and total savings
- Item-by-item breakdown and year-by-year comparison
- Break-even year (when buying starts to pay off, if it ever does)

Inputs and the light/dark theme are saved in your browser.

## Run locally

Requires Node.js 20 or later.

```bash
npm ci
npm run dev
```

The app runs at <http://localhost:5000>.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run check` | TypeScript type check |

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages through
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The site is
served from the `/buy-vs-rent-italy/` sub-path, which is set as `base` in
[`vite.config.ts`](vite.config.ts).

## Tech stack

React 18, TypeScript, Vite, Tailwind CSS and Radix UI / shadcn/ui components.
The calculation formulas live in
[`client/src/lib/calculations.ts`](client/src/lib/calculations.ts); default
values and tooltip texts in [`shared/schema.ts`](shared/schema.ts).

Code structure, calculation model and publishing are described in the
[technical guide](docs/technical-guide.md).

## Disclaimer

Results are illustrative estimates based on simplified assumptions, not
financial, tax or real estate advice. Before making any decision, check the
assumptions and the applicable rules with qualified professionals.
