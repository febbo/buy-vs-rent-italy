import type { CalculatorInput, CalculationResult, YearlyBreakdown, MortgagePayment } from "@shared/schema";

export function calculateMortgagePayment(
  principal: number,
  annualRate: number,
  termYears: number
): number {
  if (annualRate === 0) return principal / (termYears * 12);

  const monthlyRate = annualRate / 100 / 12;
  const numPayments = termYears * 12;

  return (
    (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
    (Math.pow(1 + monthlyRate, numPayments) - 1)
  );
}

export function generateAmortizationSchedule(
  principal: number,
  annualRate: number,
  termYears: number
): MortgagePayment[] {
  const monthlyPayment = calculateMortgagePayment(principal, annualRate, termYears);
  const monthlyRate = annualRate / 100 / 12;
  const schedule: MortgagePayment[] = [];

  let balance = principal;

  for (let month = 1; month <= termYears * 12; month++) {
    const interestPayment = balance * monthlyRate;
    const principalPayment = monthlyPayment - interestPayment;
    balance -= principalPayment;

    schedule.push({
      month,
      principal: principalPayment,
      interest: interestPayment,
      balance: Math.max(0, balance),
      totalPayment: monthlyPayment,
    });
  }

  return schedule;
}

/**
 * Calcola il valore futuro di investimenti mensili ricorrenti
 */
function calculateFutureValueOfMonthlySavings(
  monthlySavings: number,
  annualReturn: number,
  years: number
): number {
  if (annualReturn === 0) return monthlySavings * 12 * years;

  const monthlyRate = annualReturn / 12;
  const months = years * 12;

  // Formula del valore futuro di una rendita
  return monthlySavings * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
}

export function calculateRentVsBuy(inputs: CalculatorInput): CalculationResult {
  return calculateRentVsBuyInternal(inputs, true);
}

function calculateRentVsBuyInternal(inputs: CalculatorInput, calculateBreakEven: boolean = true): CalculationResult {
  const {
    yearsInHome,
    homePrice,
    downPaymentPercent,
    initialRenovation,
    mortgageRate,
    mortgageTerm,
    notaioFees,
    buyingAgencyFeePercent,
    sellerType,
    mortgageNotaryFee,
    mortgageProcessingFee,
    mortgageAppraisal,
    homeownersInsurance,
    condominioFees,
    maintenanceReserve,
    propertyAppreciation,
    sellingCosts,
    monthlyRent,
    rentIncrease,
    securityDeposit,
    agencyFeePercent,
    investmentReturn,
    marginalTaxRate,
  } = inputs;

  const downPayment = (homePrice * downPaymentPercent) / 100;
  const loanAmount = homePrice - downPayment;

  // ===== CALCOLO TASSE D'ACQUISTO (PRIMA CASA) =====
  let iva = 0;
  let impostaRegistro = 0;
  let impostaCatastale = 0;
  let impostaIpotecaria = 0;

  if (sellerType === "privato") {
    impostaRegistro = (homePrice * 2) / 100;
    impostaCatastale = 50;
    impostaIpotecaria = 50;
  } else if (sellerType === "impresa_nuova") {
    iva = (homePrice * 4) / 100;
    impostaRegistro = 200;
    impostaCatastale = 200;
    impostaIpotecaria = 200;
  } else if (sellerType === "impresa_usato") {
    impostaRegistro = (homePrice * 2) / 100;
    impostaCatastale = 200;
    impostaIpotecaria = 200;
  }

  const totalPurchaseTaxes = iva + impostaRegistro + impostaCatastale + impostaIpotecaria;

  // ===== CALCOLO COSTI MUTUO =====
  const mortgageNotaryFeeAmount = (loanAmount * mortgageNotaryFee) / 100;
  const mortgageProcessingFeeAmount = (loanAmount * mortgageProcessingFee) / 100;
  const mortgageAppraisalAmount = mortgageAppraisal;
  const substituteTaxAmount = (loanAmount * 0.25) / 100; // Prima Casa
  const totalMortgageCosts = mortgageNotaryFeeAmount + mortgageProcessingFeeAmount + 
                             mortgageAppraisalAmount + substituteTaxAmount;

  // Commissioni agenzia acquisto con IVA 22%
  const buyingAgencyFeeBase = (homePrice * buyingAgencyFeePercent) / 100;
  const buyingAgencyFee = buyingAgencyFeeBase * 1.22; // +22% IVA

  const closingCosts = (homePrice * notaioFees) / 100 + totalPurchaseTaxes + totalMortgageCosts + buyingAgencyFee;

  // ===== PIANO DI AMMORTAMENTO =====
  const amortization = generateAmortizationSchedule(loanAmount, mortgageRate, mortgageTerm);
  const monthlyMortgagePayment = amortization[0]?.totalPayment || 0;

  // Pagamenti effettivi nel periodo di permanenza (limitato alla durata del mutuo)
  const monthsInPeriod = Math.min(yearsInHome * 12, mortgageTerm * 12);
  const paymentsInPeriod = amortization.slice(0, monthsInPeriod);
  const totalInterestInPeriod = paymentsInPeriod.reduce((sum, p) => sum + p.interest, 0);
  const totalPrincipalInPeriod = paymentsInPeriod.reduce((sum, p) => sum + p.principal, 0);
  const remainingMortgage = loanAmount - totalPrincipalInPeriod;

  // Interesse totale su tutto il mutuo (per info)
  const totalInterestFullTerm = amortization.reduce((sum, p) => sum + p.interest, 0);

  // ===== COSTI ANNUALI PROPRIETÀ =====
  const totalPropertyTax = 0; // IMU esente per Prima Casa
  const totalInsurance = homeownersInsurance * yearsInHome;
  const totalCondominio = condominioFees * yearsInHome;
  const totalMaintenance = (homePrice * maintenanceReserve / 100) * yearsInHome;

  // ===== CALCOLO VENDITA FUTURA =====
  const expectedSalePrice = homePrice * Math.pow(1 + propertyAppreciation / 100, yearsInHome);
  const sellingCostsAmount = (expectedSalePrice * sellingCosts) / 100;
  const netProceeds = expectedSalePrice - sellingCostsAmount - remainingMortgage;

  // ===== CALCOLO NETTO ACQUISTO =====
  // Totale rate effettivamente pagate (non può superare la durata del mutuo)
  const totalMortgagePaymentsOverPeriod = paymentsInPeriod.reduce((sum, p) => sum + p.totalPayment, 0);

  const buyingTotalOutflow = 
    downPayment +
    initialRenovation +
    closingCosts +
    totalMortgagePaymentsOverPeriod +
    totalPropertyTax +
    totalInsurance +
    totalCondominio +
    totalMaintenance;

  // Costo netto = tutto quello che spendi meno quello che recuperi vendendo
  const buyingNetCost = buyingTotalOutflow - netProceeds;

  // ===== CALCOLO AFFITTO =====
  const securityDepositAmount = monthlyRent * securityDeposit;
  // Commissioni agenzia affitto con IVA 22%
  const rentingAgencyFeeBase = (monthlyRent * 12 * agencyFeePercent) / 100;
  const agencyFee = rentingAgencyFeeBase * 1.22; // +22% IVA

  let totalRent = 0;
  let currentRent = monthlyRent;

  for (let year = 0; year < yearsInHome; year++) {
    totalRent += currentRent * 12;
    currentRent *= 1 + rentIncrease / 100;
  }

  const rentingTotalOutflow = totalRent + agencyFee;

  // ===== CALCOLO INVESTIMENTI (ETF con tassazione finale sulle plusvalenze) =====
  // Tasso di rendimento lordo annuo
  const grossInvestmentReturn = investmentReturn / 100;

  // SCENARIO AFFITTO: Investi il capitale iniziale che non hai speso (inclusa ristrutturazione)
  const capitalNotSpent = downPayment + initialRenovation + closingCosts;
  const initialCapitalFinalValue = capitalNotSpent * Math.pow(1 + grossInvestmentReturn, yearsInHome);
  const initialCapitalGains = initialCapitalFinalValue - capitalNotSpent;
  const taxOnInitialGains = initialCapitalGains * (marginalTaxRate / 100);
  const initialCapitalGrowth = initialCapitalGains - taxOnInitialGains;

  // SCENARIO AFFITTO: Calcola la differenza mensile media e investila
  // Differenza mensile = (costi proprietà mensili - affitto mensile)
  const avgMonthlyBuyingCost = buyingTotalOutflow / (yearsInHome * 12);
  const avgMonthlyRentingCost = rentingTotalOutflow / (yearsInHome * 12);
  const avgMonthlySavings = avgMonthlyBuyingCost - avgMonthlyRentingCost;

  // Se affittando risparmi ogni mese, investi la differenza
  let monthlySavingsGrowth = 0;
  if (avgMonthlySavings > 0) {
    const monthlySavingsCapitalInvested = avgMonthlySavings * 12 * yearsInHome;
    const monthlySavingsFinalValue = calculateFutureValueOfMonthlySavings(
      avgMonthlySavings,
      grossInvestmentReturn,
      yearsInHome
    );
    const monthlySavingsGains = monthlySavingsFinalValue - monthlySavingsCapitalInvested;
    const taxOnMonthlySavingsGains = monthlySavingsGains * (marginalTaxRate / 100);
    monthlySavingsGrowth = monthlySavingsGains - taxOnMonthlySavingsGains;
  }

  const totalInvestmentGains = initialCapitalGrowth + monthlySavingsGrowth;

  // ===== COSTO NETTO AFFITTO =====
  const rentingNetCost = rentingTotalOutflow - totalInvestmentGains;

  // ===== CONFRONTO FINALE =====
  const buyingSaves = buyingNetCost < rentingNetCost;
  const savings = Math.abs(buyingNetCost - rentingNetCost);

  // Break-even: trova l'anno in cui comprare diventa conveniente
  let breakEvenYear: number | null = null;
  if (calculateBreakEven) {
    for (let testYears = 1; testYears <= 30; testYears++) {
      const modifiedInputs = { ...inputs, yearsInHome: testYears };
      const testResult = calculateRentVsBuyInternal(modifiedInputs, false);
      if (testResult.buying.netCost < testResult.renting.netCost) {
        breakEvenYear = testYears;
        break;
      }
    }
  }

  // ===== BREAKDOWN ANNUALE =====
  const yearlyBreakdown: YearlyBreakdown[] = [];
  let buyingCumulative = downPayment + initialRenovation + closingCosts;
  let rentingCumulative = 0;
  let yearRent = monthlyRent;

  for (let year = 1; year <= yearsInHome; year++) {
    // Il mutuo si paga solo fino alla sua scadenza
    const yearMortgage = year <= mortgageTerm ? monthlyMortgagePayment * 12 : 0;
    const yearPropertyTax = 0; // IMU esente
    const yearCondominio = condominioFees;
    const yearMaintenance = (homePrice * maintenanceReserve) / 100;

    buyingCumulative += yearMortgage + yearPropertyTax + homeownersInsurance + 
                        yearCondominio + yearMaintenance;
    rentingCumulative += yearRent * 12;

    yearlyBreakdown.push({
      year,
      buyingCosts: {
        mortgagePayment: yearMortgage,
        propertyTax: yearPropertyTax,
        insurance: homeownersInsurance,
        condominio: yearCondominio,
        maintenance: yearMaintenance,
        total: yearMortgage + yearPropertyTax + homeownersInsurance + 
               yearCondominio + yearMaintenance,
      },
      rentingCosts: {
        rent: yearRent * 12,
        maintenance: 0,
        total: yearRent * 12,
      },
      buyingCumulative,
      rentingCumulative,
    });

    yearRent *= 1 + rentIncrease / 100;
  }

  return {
    buying: {
      downPayment,
      initialRenovation,
      closingCosts,
      purchaseTaxes: {
        iva,
        impostaRegistro,
        impostaCatastale,
        impostaIpotecaria,
        total: totalPurchaseTaxes,
      },
      monthlyMortgagePayment,
      totalMortgagePayments: totalMortgagePaymentsOverPeriod,
      totalInterest: totalInterestInPeriod,
      mortgageCosts: {
        notaryFee: mortgageNotaryFeeAmount,
        processingFee: mortgageProcessingFeeAmount,
        appraisal: mortgageAppraisalAmount,
        substituteTax: substituteTaxAmount,
        total: totalMortgageCosts,
      },
      totalPropertyTax,
      totalInsurance,
      totalCondominio,
      totalMaintenance,
      totalCashOutflow: buyingTotalOutflow,
      expectedSalePrice,
      sellingCosts: sellingCostsAmount,
      remainingMortgage,
      netProceeds,
      opportunityCost: 0, // Rimosso: ora è incluso nell'investmentGains dell'affitto
      netCost: buyingNetCost,
    },
    renting: {
      securityDeposit: securityDepositAmount,
      agencyFee,
      totalRent,
      totalMaintenance: 0,
      totalCashOutflow: rentingTotalOutflow,
      investmentGains: totalInvestmentGains,
      netCost: rentingNetCost,
    },
    comparison: {
      buyingSaves,
      savings,
      breakEvenYear,
    },
    yearlyBreakdown,
  };
}