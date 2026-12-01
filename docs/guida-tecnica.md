# Guida tecnica — Calcolatore Affitto vs Acquisto Italia

🇬🇧 [Read in English](technical-guide.md)

Questa guida descrive il codice, il funzionamento, i comandi di sviluppo e la
pubblicazione del progetto.

## 1. Che cos'è l'app

È una singola pagina web statica in italiano che confronta il costo netto
stimato di comprare una prima casa e quello di affittarla per un numero di anni
scelto dall'utente.

- **Frontend:** React 18 e TypeScript.
- **Sviluppo e build:** Vite. Non c'è un server applicativo: la build produce
  solo file statici (HTML, CSS, JS).
- **Stile:** Tailwind CSS, variabili CSS e componenti accessibili basati su
  Radix UI (stile shadcn/ui).
- **Dati:** nessun database e nessuna API. Gli input e il tema sono salvati nel
  `localStorage` del browser.
- **Calcoli:** eseguiti localmente nel browser.

## 2. Struttura del progetto

```text
client/
  index.html                 Documento HTML di partenza per Vite
  src/
    main.tsx                 Monta React e importa gli stili
    App.tsx                  Provider di tema e tooltip, monta la pagina
    index.css                Stili globali, temi e token CSS
    pages/
      calculator.tsx         Pagina del calcolatore e stato degli input
    components/
      buying-inputs.tsx      Input e riepiloghi per l'acquisto
      renting-inputs.tsx     Input per l'affitto e gli investimenti
      slider-input.tsx       Slider riutilizzabile con tacche e formattazione
      breakdown-view.tsx     Confronto e dettaglio dei costi
      kpi-banner.tsx         Risultato sintetico in evidenza
      info-tooltip.tsx       Tooltip informativi
      theme-provider.tsx     Stato e persistenza del tema
      theme-toggle.tsx       Controllo per cambiare tema
      ui/                    Primitivi UI (button, card, label, popover,
                             progress, select, slider, tabs, tooltip)
    lib/
      calculations.ts        Formule di mutuo, acquisto, affitto e confronto
      currency.ts            Formattazione e parsing di importi e percentuali
      utils.ts               Utility condivise, incluse classi CSS
shared/
  schema.ts                  Tipi, valori iniziali, schema Zod e testi tooltip
docs/
  guida-tecnica.md           Questa guida
  technical-guide.md         Questa guida, in inglese
```

### File di configurazione principali

- `package.json`: dipendenze e comandi npm.
- `package-lock.json`: versioni risolte delle dipendenze.
- `vite.config.ts`: plugin, alias, percorso base e destinazione della build
  (`dist/`).
- `tsconfig.json`: controllo dei tipi e alias TypeScript.
- `tailwind.config.ts` e `postcss.config.js`: configurazione dello stile.
- `components.json`: impostazioni per aggiungere componenti shadcn/ui.
- `design_guidelines.md`: indicazioni di design.
- `.github/workflows/deploy.yml`: pubblicazione su GitHub Pages.

## 3. Come funziona il calcolatore

### Flusso dell'interfaccia

1. `main.tsx` crea la root React e carica `index.css`.
2. `App.tsx` monta i provider di tema e tooltip e la pagina del calcolatore.
3. `pages/calculator.tsx` carica gli input iniziali o quelli salvati nel
   browser, aggiorna lo stato e invoca `calculateRentVsBuy`.
4. `BuyingInputs` e `RentingInputs` raccolgono gli scenari tramite slider,
   select e controlli di reset.
5. `BreakdownView` e `KpiBanner` mostrano il confronto e il dettaglio dei
   risultati.

### Modello di calcolo

`client/src/lib/calculations.ts` contiene le funzioni di calcolo:

- calcolo della rata mensile e piano di ammortamento del mutuo;
- anticipo, imposte e spese di acquisto, con importi diversi per venditore
  privato, nuova costruzione e impresa su immobile usato;
- assicurazione, condominio e riserva di manutenzione;
- crescita ipotizzata del valore dell'immobile, costi di vendita e mutuo
  residuo;
- affitto totale con incremento annuale, commissione di agenzia e cauzione;
- valore ipotetico degli investimenti e tassazione delle plusvalenze impostata
  dall'utente;
- confronto tra costi netti e breakdown annuale;
- ricerca dell'anno di pareggio, fino a 30 anni.

`shared/schema.ts` definisce il tipo `CalculatorInput`, i valori iniziali, i
limiti descrittivi dello schema Zod, i tipi dei risultati e i testi informativi.

Le ipotesi fiscali e finanziarie sono semplificazioni configurabili. Ad esempio,
il calcolo usa ipotesi relative alla prima casa e all'IMU; non copre ogni
eccezione normativa, comune o situazione personale. Aggiornare le regole
richiede di controllare sia le formule in `calculations.ts`, sia le spiegazioni
e i valori in `shared/schema.ts` e i riepiloghi dell'interfaccia.

### Dati salvati nel browser

- Gli input sono salvati con la chiave `italy-rent-vs-buy-inputs`.
- Il tema è salvato con la chiave `italy-calculator-theme`.
- Il salvataggio è locale al browser e all'origine (dominio/protocollo/porta):
  cambiando dominio le impostazioni non vengono trasferite.

## 4. Comandi disponibili

| Comando | Scopo |
| --- | --- |
| `npm ci` | Installa le dipendenze esattamente dal lockfile |
| `npm run dev` | Avvia il server di sviluppo Vite su `http://localhost:5000` |
| `npm run check` | Esegue il controllo dei tipi TypeScript |
| `npm run build` | Genera il sito statico in `dist/` |
| `npm run preview` | Serve localmente la build di `dist/` per provarla |

Requisiti: Node.js 20 o successivo.

## 5. Pubblicazione

La cartella `dist/` generata da `npm run build` è un sito statico.

Il sito è pubblicato su GitHub Pages
(<https://febbo.github.io/buy-vs-rent-italy/>) dal workflow
`.github/workflows/deploy.yml`, che a ogni push su `main` (o avviandolo a mano
da GitHub → Actions) installa le dipendenze, esegue il controllo dei tipi, fa
la build e pubblica `dist/`.

Configurazione una tantum su GitHub: **Settings → Pages → Source: GitHub
Actions**. Con il piano gratuito il repository deve essere pubblico.

Poiché il sito è servito dal sotto-percorso `/buy-vs-rent-italy/`,
`vite.config.ts` imposta `base: "/buy-vs-rent-italy/"` per `build` e `preview`,
mentre `npm run dev` resta sulla radice `/`. Se il repository viene rinominato o
si usa un dominio personalizzato, aggiorna `base` di conseguenza (con un dominio
proprio va impostato a `"/"`).

L'app ha una sola pagina, quindi non serve configurare un fallback delle route.

## 6. Configurazione grafica e dipendenze

- Gli alias `@/` e `@shared/` sono definiti in Vite e TypeScript; `@/` punta a
  `client/src` e `@shared/` a `shared`.
- `index.css` contiene i token dei temi chiaro/scuro e gli stili globali.
- I componenti in `components/ui` sono condivisi: modificarli cambia tutte le
  parti dell'interfaccia che li usano. Per aggiungerne altri si può usare la CLI
  di shadcn/ui, che legge `components.json`, installando anche il relativo
  pacchetto Radix.

## 7. Origine del progetto

Il progetto è nato su Replit a partire da un template full-stack (Express,
Drizzle/PostgreSQL, sessioni). Il server, la configurazione del database, i
plugin Replit e i componenti UI inutilizzati sono stati rimossi perché il
calcolatore funziona interamente nel browser.

## 8. Limiti e responsabilità

I risultati dipendono dai valori immessi e dalle semplificazioni del modello.
Non costituiscono consulenza finanziaria, fiscale, legale o immobiliare. Prima
di affidarsi alle stime, controlla con un professionista le imposte, gli oneri
locali, i termini del mutuo e le ipotesi di rendimento.
