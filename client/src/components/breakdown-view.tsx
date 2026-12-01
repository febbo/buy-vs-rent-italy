import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { formatCurrency, formatPercent } from "@/lib/currency";
import type { CalculationResult } from "@shared/schema";
import { Progress } from "@/components/ui/progress";
import { InfoTooltip } from "./info-tooltip";
import { tooltipContent } from "@shared/schema";

interface BreakdownViewProps {
  result: CalculationResult;
  inputs: any;
}

export function BreakdownView({ result, inputs }: BreakdownViewProps) {
  const buyingTotal = result.buying.netCost;
  const rentingTotal = result.renting.netCost;
  const maxCost = Math.max(buyingTotal, rentingTotal);

  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-6">Dettaglio Costi</h2>
      
      <Tabs defaultValue="comparison" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="comparison" data-testid="tab-comparison">Confronto</TabsTrigger>
          <TabsTrigger value="buying" data-testid="tab-buying">Dettagli Acquisto</TabsTrigger>
          <TabsTrigger value="renting" data-testid="tab-renting">Dettagli Affitto</TabsTrigger>
        </TabsList>

        <TabsContent value="comparison" className="space-y-6 mt-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium flex items-center">
                  Costo Netto Acquisto
                  <InfoTooltip content={tooltipContent.netCostBuying} />
                </span>
                <span className="font-mono font-bold" data-testid="text-buying-total">
                  {formatCurrency(buyingTotal)}
                </span>
              </div>
              <Progress 
                value={(buyingTotal / maxCost) * 100} 
                className={buyingTotal < rentingTotal ? "bg-chart-2/20" : "bg-destructive/20"}
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium flex items-center">
                  Costo Netto Affitto
                  <InfoTooltip content={tooltipContent.netCostRenting} />
                </span>
                <span className="font-mono font-bold" data-testid="text-renting-total">
                  {formatCurrency(rentingTotal)}
                </span>
              </div>
              <Progress 
                value={(rentingTotal / maxCost) * 100}
                className={rentingTotal < buyingTotal ? "bg-chart-2/20" : "bg-destructive/20"}
              />
            </div>

            <div className="pt-4 border-t">
              <div className="flex justify-between items-center">
                <span className="text-base font-semibold">
                  {result.comparison.buyingSaves ? "Acquisto Risparmia" : "Affitto Risparmia"}
                </span>
                <span className="text-lg font-mono font-bold text-chart-2" data-testid="text-savings">
                  {formatCurrency(result.comparison.savings)}
                </span>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="buying" className="space-y-4 mt-6">
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Anticipo (PAGHI)</span>
              <span className="font-mono text-destructive">+{formatCurrency(result.buying.downPayment)}</span>
            </div>
            {inputs.initialRenovation > 0 && (
              <div className="flex justify-between">
                <span className="text-muted-foreground flex items-center">
                  Ristrutturazione Iniziale (PAGHI)
                  <InfoTooltip content={tooltipContent.initialRenovation} />
                </span>
                <span className="font-mono text-destructive">+{formatCurrency(inputs.initialRenovation)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground flex items-center">
                Costi di Chiusura (PAGHI)
                <InfoTooltip content={tooltipContent.closingCosts} />
              </span>
              <span className="font-mono text-destructive">+{formatCurrency(result.buying.closingCosts)}</span>
            </div>
            
            <div className="pt-2 border-t">
              <div className="flex justify-between font-medium mb-2">
                <span className="text-muted-foreground">Imposte di Acquisto</span>
              </div>
              <div className="space-y-2 pl-2">
                {result.buying.purchaseTaxes.iva > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground text-xs">IVA (4%)</span>
                    <span className="font-mono text-xs">{formatCurrency(result.buying.purchaseTaxes.iva)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-xs">Imposta di Registro</span>
                  <span className="font-mono text-xs">{formatCurrency(result.buying.purchaseTaxes.impostaRegistro)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-xs">Imposta Catastale</span>
                  <span className="font-mono text-xs">{formatCurrency(result.buying.purchaseTaxes.impostaCatastale)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-xs">Imposta Ipotecaria</span>
                  <span className="font-mono text-xs">{formatCurrency(result.buying.purchaseTaxes.impostaIpotecaria)}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t">
              <div className="flex justify-between font-medium mb-2">
                <span className="text-muted-foreground">Dettagli Mutuo</span>
              </div>
              <div className="space-y-2 pl-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-xs">Rata Mensile</span>
                  <span className="font-mono text-xs">{formatCurrency(result.buying.monthlyMortgagePayment)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground flex items-center">Totale Rate (PAGHI)</span>
                  <span className="font-mono text-destructive">+{formatCurrency(result.buying.totalMortgagePayments)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-xs">Interessi Totali</span>
                  <span className="font-mono text-xs">{formatCurrency(result.buying.totalInterest)}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t">
              <div className="flex justify-between font-medium mb-2">
                <span className="text-muted-foreground">Costi Mutuo</span>
              </div>
              <div className="space-y-2 pl-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-xs">Atto Notarile Mutuo</span>
                  <span className="font-mono text-xs">{formatCurrency(result.buying.mortgageCosts.notaryFee)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-xs">Istruttoria</span>
                  <span className="font-mono text-xs">{formatCurrency(result.buying.mortgageCosts.processingFee)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-xs">Perizia</span>
                  <span className="font-mono text-xs">{formatCurrency(result.buying.mortgageCosts.appraisal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground text-xs">Imposta Sostitutiva</span>
                  <span className="font-mono text-xs">{formatCurrency(result.buying.mortgageCosts.substituteTax)}</span>
                </div>
              </div>
            </div>
            {result.buying.totalPropertyTax > 0 && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tassa di Proprietà (IMU)</span>
                <span className="font-mono">{formatCurrency(result.buying.totalPropertyTax)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Assicurazione (PAGHI)</span>
              <span className="font-mono text-destructive">+{formatCurrency(result.buying.totalInsurance)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Spese Condominiali Straordinarie (PAGHI)</span>
              <span className="font-mono text-destructive">+{formatCurrency(result.buying.totalCondominio)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Manutenzione (PAGHI)</span>
              <span className="font-mono text-destructive">+{formatCurrency(result.buying.totalMaintenance)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t">
              <span className="text-muted-foreground font-medium">Totale Uscite</span>
              <span className="font-mono font-semibold text-destructive">{formatCurrency(result.buying.totalCashOutflow)}</span>
            </div>
            
            <div className="pt-2 text-xs text-muted-foreground italic">
              Alla vendita, recuperi:
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Prezzo Vendita Previsto (RICEVI)</span>
              <span className="font-mono text-chart-2">-{formatCurrency(result.buying.expectedSalePrice)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Costi di Vendita (PAGHI)</span>
              <span className="font-mono text-destructive">+{formatCurrency(result.buying.sellingCosts)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Mutuo Residuo (PAGHI)</span>
              <span className="font-mono text-destructive">+{formatCurrency(result.buying.remainingMortgage)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t">
              <span className="text-muted-foreground font-medium">Ricavo Netto da Vendita</span>
              <span className="font-mono font-semibold text-chart-2">{formatCurrency(result.buying.netProceeds)}</span>
            </div>
            {result.buying.opportunityCost > 0 && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Costo Opportunità</span>
                <span className="font-mono text-destructive">+{formatCurrency(result.buying.opportunityCost)}</span>
              </div>
            )}
            <div className="pt-2 text-xs text-muted-foreground italic">
              Costo Netto = Uscite - Ricavo da Vendita
            </div>
            <div className="flex justify-between pt-2 border-t-2">
              <span className="font-semibold">Costo Netto</span>
              <span className="font-mono font-bold text-lg">{formatCurrency(result.buying.netCost)}</span>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="renting" className="space-y-4 mt-6">
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Deposito Cauzionale (INFORMATIVO)</span>
              <span className="font-mono text-muted-foreground">{formatCurrency(result.renting.securityDeposit)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground flex items-center">
                Commissioni Agenzia (PAGHI)
                <InfoTooltip content={tooltipContent.agencyFee} />
              </span>
              <span className="font-mono text-destructive">+{formatCurrency(result.renting.agencyFee)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Totale Affitto Pagato (PAGHI)</span>
              <span className="font-mono text-destructive">+{formatCurrency(result.renting.totalRent)}</span>
            </div>
            {result.renting.totalMaintenance > 0 && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Manutenzione (PAGHI)</span>
                <span className="font-mono text-destructive">+{formatCurrency(result.renting.totalMaintenance)}</span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t">
              <span className="text-muted-foreground font-medium">Totale Uscite</span>
              <span className="font-mono font-semibold text-destructive">{formatCurrency(result.renting.totalCashOutflow)}</span>
            </div>
            
            <div className="pt-2 text-xs text-muted-foreground italic">
              Capitale che investi invece di comprare:
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground flex items-center">
                Guadagni da Investimento (RICEVI)
                <InfoTooltip content={tooltipContent.investmentGains} />
              </span>
              <span className="font-mono text-chart-2">-{formatCurrency(result.renting.investmentGains)}</span>
            </div>
            
            <div className="pt-2 text-xs text-muted-foreground italic">
              Costo Netto = Affitti Pagati - Guadagni Investimenti
            </div>
            <div className="flex justify-between pt-2 border-t-2">
              <span className="font-semibold">Costo Netto</span>
              <span className="font-mono font-bold text-lg">{formatCurrency(result.renting.netCost)}</span>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  );
}
