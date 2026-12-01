# Calcolatore Affitto vs Acquisto — Italia

🇬🇧 [Read in English](README.en.md)

**Sito:** <https://febbo.github.io/buy-vs-rent-italy/>

Calcolatore web per capire se, nel tuo caso, conviene **comprare casa o restare
in affitto** in Italia. Muovi gli slider e il risultato si aggiorna subito:
quanto costa ciascuna opzione nel periodo scelto e quale ti fa risparmiare.

Tutto avviene nel browser: nessun account, nessun server, nessun dato inviato.

## Cosa considera

**Acquisto**
- Mutuo: anticipo, tasso, durata, rata mensile e piano di ammortamento
- Imposte d'acquisto con agevolazioni **prima casa**, per venditore privato,
  nuova costruzione o impresa
- Notaio, agenzia, istruttoria, perizia e imposta sostitutiva sul mutuo
- Eventuale ristrutturazione iniziale
- Condominio, assicurazione e manutenzione (IMU esente per la prima casa)
- Rivalutazione dell'immobile, costi di vendita e debito residuo a fine periodo

**Affitto**
- Canone mensile con aumento annuo
- Cauzione e commissione d'agenzia
- Rendimento ipotetico investendo l'anticipo e la differenza di spesa mensile,
  al netto della tassazione sulle plusvalenze

**Risultato**
- Costo netto di ciascuna opzione e risparmio complessivo
- Dettaglio voce per voce e confronto anno per anno
- Anno di pareggio (quando comprare inizia a convenire, se succede)

Gli input e il tema chiaro/scuro restano salvati nel browser.

## Avvio in locale

Requisiti: Node.js 20 o successivo.

```bash
npm ci
npm run dev
```

L'app è disponibile su <http://localhost:5000>.

| Comando | Scopo |
| --- | --- |
| `npm run dev` | Server di sviluppo con ricaricamento automatico |
| `npm run build` | Genera il sito statico in `dist/` |
| `npm run preview` | Prova in locale la build di produzione |
| `npm run check` | Controllo dei tipi TypeScript |

## Pubblicazione

A ogni push su `main` il sito viene compilato e pubblicato su GitHub Pages
tramite [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Il sito
è servito dal percorso `/buy-vs-rent-italy/`, impostato come `base` in
[`vite.config.ts`](vite.config.ts).

## Tecnologie

React 18, TypeScript, Vite, Tailwind CSS e componenti Radix UI / shadcn/ui.
Le formule di calcolo sono in
[`client/src/lib/calculations.ts`](client/src/lib/calculations.ts); valori
iniziali e testi informativi in [`shared/schema.ts`](shared/schema.ts).

Struttura del codice, modello di calcolo e pubblicazione sono descritti nella
[guida tecnica](docs/guida-tecnica.md).

## Avvertenza

I risultati sono stime illustrative basate su ipotesi semplificate, non
consulenza finanziaria, fiscale o immobiliare. Prima di prendere decisioni,
verifica le ipotesi e le regole applicabili con professionisti qualificati.
