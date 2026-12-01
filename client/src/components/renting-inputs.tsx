import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SliderInput } from "./slider-input";
import { tooltipContent, type CalculatorInput } from "@shared/schema";
import { RotateCcw } from "lucide-react";

interface RentingInputsProps {
  inputs: CalculatorInput;
  onUpdate: (updates: Partial<CalculatorInput>) => void;
}

export function RentingInputs({ inputs, onUpdate }: RentingInputsProps) {
  const annualRentIncreaseAmount = (inputs.monthlyRent * 12 * inputs.rentIncrease) / 100;
  const securityDepositAmount = inputs.monthlyRent * inputs.securityDeposit;
  const agencyFeeBase = (inputs.monthlyRent * 12 * inputs.agencyFeePercent) / 100;
  const agencyFeeAmount = agencyFeeBase * 1.22; // +22% IVA
  
  return (
    <Card className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Costi di Affitto</h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onUpdate({
            monthlyRent: 700,
            rentIncrease: 0.5,
            securityDeposit: 3,
            agencyFeePercent: 10,
            investmentReturn: 5,
            marginalTaxRate: 26,
          })}
          data-testid="button-reset-renting"
        >
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset
        </Button>
      </div>
      
      <SliderInput
        label="Affitto Mensile"
        value={inputs.monthlyRent}
        onChange={(monthlyRent) => onUpdate({ monthlyRent })}
        min={300}
        max={5000}
        step={50}
        prefix="€"
        testId="input-monthly-rent"
      />

      <div className="space-y-3">
        <SliderInput
          label="Variazione Media Annuale dell'Affitto"
          value={inputs.rentIncrease}
          onChange={(rentIncrease) => onUpdate({ rentIncrease })}
          min={0}
          max={10}
          step={0.5}
          suffix="%"
          postSuffix="all'anno in media"
          testId="input-rent-increase"
        />
        <p className="text-sm text-muted-foreground text-right font-mono">
          = €{annualRentIncreaseAmount.toLocaleString('it-IT', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}/anno
        </p>
      </div>

      <div className="space-y-3">
        <SliderInput
          label="Deposito Cauzionale"
          value={inputs.securityDeposit}
          onChange={(securityDeposit) => onUpdate({ securityDeposit })}
          min={0}
          max={6}
          step={1}
          postSuffix="mesi"
          testId="input-security-deposit"
        />
        <p className="text-sm text-muted-foreground text-right font-mono">
          = €{securityDepositAmount.toLocaleString('it-IT', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
        </p>
      </div>

      <div className="space-y-3">
        <SliderInput
          label="Commissioni Agenzia (+ IVA 22%, pagate una sola volta)"
          value={inputs.agencyFeePercent}
          onChange={(agencyFeePercent) => onUpdate({ agencyFeePercent })}
          min={0}
          max={20}
          step={1}
          suffix="%"
          postSuffix="dell'affitto annuale"
          testId="input-agency-fee"
          tooltip="Le commissioni di agenzia per l'affitto si pagano una sola volta all'inizio del contratto. In Italia, tipicamente corrispondono a una percentuale dell'affitto annuale (circa 10% o un mese di affitto) più IVA al 22% e vengono pagate all'agenzia immobiliare che ha mediato il contratto di locazione."
        />
        <p className="text-sm text-muted-foreground text-right font-mono">
          = €{agencyFeeAmount.toLocaleString('it-IT', { minimumFractionDigits: 0, maximumFractionDigits: 0 })} (IVA inclusa)
        </p>
      </div>

      <SliderInput
        label="Rendimento dei Risparmi Investiti"
        value={inputs.investmentReturn}
        onChange={(investmentReturn) => onUpdate({ investmentReturn })}
        min={0}
        max={15}
        step={0.5}
        suffix="%"
        postSuffix="all'anno"
        tooltip={tooltipContent.returnOnInvestment}
        testId="input-investment-return"
      />

      <SliderInput
        label="Aliquota Fiscale sulle Plusvalenze (Capital Gains Tax)"
        value={inputs.marginalTaxRate}
        onChange={(marginalTaxRate) => onUpdate({ marginalTaxRate })}
        min={0}
        max={50}
        step={1}
        suffix="%"
        tooltip={tooltipContent.marginalTaxRate}
        testId="input-tax-rate"
      />
    </Card>
  );
}
