import { z } from "zod";

// Seller type options for Italian property purchase
export const sellerTypeSchema = z.enum(["privato", "impresa_nuova", "impresa_usato"]);
export type SellerType = z.infer<typeof sellerTypeSchema>;

// Calculator Input Schemas
export const calculatorInputSchema = z.object({
  // Time Horizon
  yearsInHome: z.number().min(1).max(50).default(10),
  
  // Buying Inputs
  homePrice: z.number().min(0).default(250000),
  downPaymentPercent: z.number().min(0).max(100).default(20),
  initialRenovation: z.number().min(0).default(0), // € for initial renovation costs
  mortgageRate: z.number().min(0).max(20).default(3.5),
  mortgageTerm: z.number().min(1).max(50).default(30),
  
  // Seller type determines tax structure (tool assumes Prima Casa purchase)
  sellerType: sellerTypeSchema.default("privato"),
  
  // Italian-specific purchase costs
  notaioFees: z.number().min(0).max(10).default(1.5), // % of price - variable
  buyingAgencyFeePercent: z.number().min(0).max(10).default(3), // % of price + IVA 22%
  
  // Mortgage costs
  mortgageNotaryFee: z.number().min(0).max(5).default(0.5), // % of mortgage amount for notary act
  mortgageProcessingFee: z.number().min(0).max(5).default(1), // % of mortgage for processing fee
  mortgageAppraisal: z.number().min(0).max(2000).default(350), // € for appraisal (200-500 typical)
  
  // Ownership costs (IMU exempt for Prima Casa)
  homeownersInsurance: z.number().min(0).default(500), // € per year
  condominioFees: z.number().min(0).default(1200), // € per year (extraordinary condo fees)
  maintenanceReserve: z.number().min(0).max(5).default(1.5), // % of property value per year
  
  // Property market
  propertyAppreciation: z.number().min(-10).max(20).default(2), // % per year
  sellingCosts: z.number().min(0).max(10).default(4), // % of sale price (agent + taxes)
  
  // Renting Inputs
  monthlyRent: z.number().min(0).default(700),
  rentIncrease: z.number().min(0).max(20).default(0.5), // % per year
  securityDeposit: z.number().min(0).max(12).default(3), // months
  agencyFeePercent: z.number().min(0).max(100).default(10), // % of annual rent, paid once
  
  // Investment assumptions
  investmentReturn: z.number().min(0).max(20).default(5), // % per year, gross return
  marginalTaxRate: z.number().min(0).max(100).default(26), // % capital gains tax on ETF (Italy: 26%)
});

export type CalculatorInput = z.infer<typeof calculatorInputSchema>;

// Calculation Results
export interface MortgagePayment {
  month: number;
  principal: number;
  interest: number;
  balance: number;
  totalPayment: number;
}

export interface YearlyBreakdown {
  year: number;
  buyingCosts: {
    mortgagePayment: number;
    propertyTax: number;
    insurance: number;
    condominio: number;
    maintenance: number;
    total: number;
  };
  rentingCosts: {
    rent: number;
    maintenance: number;
    total: number;
  };
  buyingCumulative: number;
  rentingCumulative: number;
}

export interface CalculationResult {
  buying: {
    downPayment: number;
    initialRenovation: number;
    closingCosts: number;
    purchaseTaxes: {
      iva: number; // Only for impresa_nuova
      impostaRegistro: number;
      impostaCatastale: number;
      impostaIpotecaria: number;
      total: number;
    };
    monthlyMortgagePayment: number;
    totalMortgagePayments: number;
    totalInterest: number;
    mortgageCosts: {
      notaryFee: number;
      processingFee: number;
      appraisal: number;
      substituteTax: number;
      total: number;
    };
    totalPropertyTax: number;
    totalInsurance: number;
    totalCondominio: number;
    totalMaintenance: number;
    totalCashOutflow: number;
    expectedSalePrice: number;
    sellingCosts: number;
    remainingMortgage: number;
    netProceeds: number;
    opportunityCost: number;
    netCost: number;
  };
  renting: {
    securityDeposit: number;
    agencyFee: number;
    totalRent: number;
    totalMaintenance: number;
    totalCashOutflow: number;
    investmentGains: number;
    netCost: number;
  };
  comparison: {
    buyingSaves: boolean;
    savings: number;
    breakEvenYear: number | null;
  };
  yearlyBreakdown: YearlyBreakdown[];
}

// Default calculator inputs for mid-size Italian city (Prima Casa purchase)
export const defaultCalculatorInputs: CalculatorInput = {
  yearsInHome: 10,
  homePrice: 250000,
  downPaymentPercent: 20,
  initialRenovation: 0,
  mortgageRate: 3.5,
  mortgageTerm: 30,
  sellerType: "privato",
  notaioFees: 1.5,
  buyingAgencyFeePercent: 3,
  mortgageNotaryFee: 0.5,
  mortgageProcessingFee: 1,
  mortgageAppraisal: 350,
  homeownersInsurance: 500,
  condominioFees: 1200,
  maintenanceReserve: 1.5,
  propertyAppreciation: 2,
  sellingCosts: 4,
  monthlyRent: 700,
  rentIncrease: 0.5,
  securityDeposit: 3,
  agencyFeePercent: 10,
  investmentReturn: 5,
  marginalTaxRate: 26,
};

// Tooltip content for Italian-specific terms
export const tooltipContent = {
  sellerType: "Il tipo di venditore determina le imposte applicabili. Privato: imposta di registro 2% del valore catastale (approssimato al 2% del prezzo). Impresa (nuova costruzione): IVA 4% + imposte fisse. Impresa (usato): imposta 2% + imposte fisse.",
  notaioFees: "Le spese notarili in Italia variano tipicamente dall'1% al 2,5% del prezzo dell'immobile e sono obbligatorie per tutte le transazioni immobiliari.",
  buyingAgencyFee: "Le commissioni di agenzia per l'acquisto si pagano una sola volta al momento della compravendita. In Italia, tipicamente corrispondono al 2-3% del prezzo di vendita più IVA al 22% e vengono pagate all'agenzia immobiliare che ha mediato l'acquisto.",
  impostaRegistro: "Per la prima casa: 2% del valore catastale se acquisto da privato o impresa (usato), €200 fissi se acquisto da impresa (nuova costruzione con IVA). Nella realtà il valore catastale è inferiore al prezzo di mercato.",
  impostaCatastale: "Per la prima casa: €50 fissi se acquisto da privato, €200 fissi se acquisto da impresa.",
  impostaIpotecaria: "Per la prima casa: €50 fissi se acquisto da privato, €200 fissi se acquisto da impresa.",
  iva: "IVA al 4% applicata solo per acquisti da impresa costruttrice entro 4 anni dal termine dei lavori. Non applicabile per acquisti da privati o da imprese dopo 4 anni.",
  condominio: "Spese condominiali straordinarie per manutenzione dell'edificio e servizi comuni (rifacimento tetto, facciata, caldaia condominiale, ecc.). Non includere le spese ordinarie: quelle si pagano comunque, sia in affitto che da proprietari.",
  propertyAppreciation: "L'apprezzamento storico degli immobili in Italia varia per regione. Le città principali hanno una media dell'1-3% annuo, le città più piccole possono avere valori inferiori o negativi.",
  sellingCosts: "I costi di vendita includono la commissione dell'agenzia (tipicamente 3%) più spese notarili e tasse. La plusvalenza può applicarsi se venduto entro 5 anni.",
  mortgageNotaryFee: "Spese notarili per l'atto del mutuo, tipicamente tra 0,2% e 1% dell'importo del mutuo.",
  mortgageProcessingFee: "Commissione di istruttoria della banca per l'analisi e l'approvazione del mutuo, tipicamente circa 1% dell'importo del mutuo.",
  mortgageAppraisal: "Perizia tecnica dell'immobile richiesta dalla banca, con costo fisso tipicamente tra €200 e €500.",
  substituteTax: "Imposta sostitutiva sul mutuo: 0,25% dell'importo del mutuo per prima casa. Sostituisce le imposte di registro, ipotecaria e catastale sul mutuo.",
  netCostBuying: "Il Costo Netto dell'Acquisto rappresenta quanto ti costerà effettivamente comprare casa nel periodo considerato. Si calcola sommando tutti i costi sostenuti (anticipo, spese notarili, imposte, mutuo, assicurazione, condominio, manutenzione) e sottraendo il ricavato netto dalla vendita futura dell'immobile (prezzo di vendita meno costi di vendita e mutuo residuo). Un valore negativo significa che recupererai più soldi dalla vendita.",
  netCostRenting: "Il Costo Netto dell'Affitto rappresenta quanto ti costerà effettivamente affittare nel periodo considerato. Si calcola sommando tutti gli affitti pagati nel tempo e sottraendo i guadagni dagli investimenti. Gli investimenti includono: (1) il capitale iniziale che non hai speso per comprare casa (anticipo + spese di acquisto) investito al tasso di rendimento scelto, e (2) eventuali risparmi mensili aggiuntivi se l'affitto costa meno della rata del mutuo. Un valore negativo significa che avrai accumulato più patrimonio investendo.",
  closingCosts: "I Costi di Chiusura includono tutte le spese necessarie per finalizzare l'acquisto: spese notarili per l'atto di compravendita, tutte le imposte di acquisto (IVA o imposta di registro, imposta catastale, imposta ipotecaria), spese notarili del mutuo, commissione di istruttoria della banca, perizia dell'immobile, e imposta sostitutiva sul mutuo. Questi costi si pagano una sola volta al momento dell'acquisto.",
  investmentGains: "I Guadagni dagli Investimenti rappresentano quanto guadagneresti investendo il denaro che NON spendi per comprare casa in ETF. Include due componenti: (1) il rendimento sul capitale iniziale risparmiato (anticipo + costi di chiusura) investito subito, e (2) il rendimento su eventuali risparmi mensili aggiuntivi se l'affitto costa meno dei costi di proprietà. I guadagni sono calcolati al lordo durante il periodo e tassati solo alla vendita finale sulle plusvalenze (capital gains tax al 26% in Italia).",
  marginalTaxRate: "Aliquota fiscale sulle plusvalenze degli ETF. In Italia, le plusvalenze derivanti dalla vendita di ETF sono tassate al 26%. La tassa si applica solo al momento della vendita finale, non annualmente, e viene calcolata sulla differenza tra il valore finale dell'investimento e il capitale investito.",
  agencyFee: "Le commissioni di agenzia per l'affitto si pagano una sola volta all'inizio del contratto. In Italia, tipicamente corrispondono a una percentuale dell'affitto annuale (circa 10% o un mese di affitto) più IVA al 22% e vengono pagate all'agenzia immobiliare che ha mediato il contratto di locazione.",
  returnOnInvestment: "Include due componenti: (1) il rendimento sul capitale iniziale risparmiato (anticipo + costi di chiusura) investito subito, e (2) il rendimento su eventuali risparmi mensili aggiuntivi se l'affitto costa meno dei costi di proprietà. I guadagni sono calcolati al lordo durante il periodo e tassati solo alla vendita finale sulle plusvalenze (capital gains tax al 26% in Italia).",
  maintenanceReserve: "Spese annue per manutenzione straordinaria: ristrutturazioni, cambio infissi, caldaia nuova, impianti. In media 1-2% del valore dell'immobile all'anno.",
  initialRenovation: "Costi di ristrutturazione iniziale sostenuti al momento dell'acquisto o dell'inizio dell'affitto (es. pittura, pavimenti, bagno). Se acquisti, questo costo va aggiunto all'anticipo e ai costi di chiusura. Se affitti, questo capitale potrebbe essere investito anziché speso per la casa."
};
