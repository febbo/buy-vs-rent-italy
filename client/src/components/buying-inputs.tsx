import { Card } from "@/components/ui/card";
import { SliderInput } from "./slider-input";
import { Label } from "@/components/ui/label";
import { InfoTooltip } from "./info-tooltip";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { tooltipContent, type CalculatorInput, type SellerType } from "@shared/schema";
import { calculateMortgagePayment, generateAmortizationSchedule } from "@/lib/calculations";
import { RotateCcw } from "lucide-react";

interface BuyingInputsProps {
  inputs: CalculatorInput;
  onUpdate: (updates: Partial<CalculatorInput>) => void;
}

export function BuyingInputs({ inputs, onUpdate }: BuyingInputsProps) {
  const downPaymentAmount = (inputs.homePrice * inputs.downPaymentPercent) / 100;
  const loanAmount = inputs.homePrice - downPaymentAmount;
  
  // Calculate mortgage details
  const monthlyPayment = loanAmount > 0 ? calculateMortgagePayment(loanAmount, inputs.mortgageRate, inputs.mortgageTerm) : 0;
  const amortization = loanAmount > 0 ? generateAmortizationSchedule(loanAmount, inputs.mortgageRate, inputs.mortgageTerm) : [];
  const totalInterest = amortization.length > 0 ? amortization.reduce((sum, p) => sum + p.interest, 0) : 0;
  
  // Calculate mortgage costs (Prima Casa: 0.25%)
  const mortgageNotaryFeeAmount = (loanAmount * inputs.mortgageNotaryFee) / 100;
  const mortgageProcessingFeeAmount = (loanAmount * inputs.mortgageProcessingFee) / 100;
  const substituteTaxAmount = (loanAmount * 0.25) / 100; // Always Prima Casa
  
  // Calculate purchase taxes based on seller type (Prima Casa)
  let iva = 0;
  let impostaRegistro = 0;
  let impostaCatastale = 0;
  let impostaIpotecaria = 0;

  if (inputs.sellerType === "privato") {
    impostaRegistro = (inputs.homePrice * 2) / 100;
    impostaCatastale = 50;
    impostaIpotecaria = 50;
  } else if (inputs.sellerType === "impresa_nuova") {
    iva = (inputs.homePrice * 4) / 100;
    impostaRegistro = 200;
    impostaCatastale = 200;
    impostaIpotecaria = 200;
  } else if (inputs.sellerType === "impresa_usato") {
    impostaRegistro = (inputs.homePrice * 2) / 100;
    impostaCatastale = 200;
    impostaIpotecaria = 200;
  }
  
  const notaioAmount = (inputs.homePrice * inputs.notaioFees) / 100;
  const buyingAgencyFeeBase = (inputs.homePrice * inputs.buyingAgencyFeePercent) / 100;
  const buyingAgencyFeeWithVAT = buyingAgencyFeeBase * 1.22;
  const maintenanceAmount = (inputs.homePrice * inputs.maintenanceReserve) / 100;
  const appreciationAmount = (inputs.homePrice * inputs.propertyAppreciation) / 100;
  const sellingCostsAmount = (inputs.homePrice * inputs.sellingCosts) / 100;

  return (
    <div className="space-y-6">
      <Card className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Acquisto Casa</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onUpdate({
              homePrice: 250000,
              downPaymentPercent: 20,
              initialRenovation: 0,
              mortgageRate: 3.5,
              mortgageTerm: 30,
            })}
            data-testid="button-reset-buying"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
        </div>
        
        <SliderInput
          label="Prezzo Casa"
          value={inputs.homePrice}
          onChange={(homePrice) => onUpdate({ homePrice })}
          min={50000}
          max={2000000}
          step={10000}
          prefix="€"
          testId="input-home-price"
        />

        <div className="space-y-3">
          <SliderInput
            label="Anticipo"
            value={inputs.downPaymentPercent}
            onChange={(downPaymentPercent) => onUpdate({ downPaymentPercent })}
            min={0}
            max={100}
            step={1}
            suffix="%"
            testId="input-down-payment"
          />
          <p className="text-sm text-muted-foreground text-right font-mono">
            = €{downPaymentAmount.toLocaleString('it-IT', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
          </p>
        </div>

        <SliderInput
          label="Ristrutturazione Iniziale"
          value={inputs.initialRenovation}
          onChange={(initialRenovation) => onUpdate({ initialRenovation })}
          min={0}
          max={400000}
          step={1000}
          prefix="€"
          tooltip={tooltipContent.initialRenovation}
          testId="input-initial-renovation"
        />

        <div className="space-y-3">
          <SliderInput
            label="Tasso Interesse Mutuo"
            value={inputs.mortgageRate}
            onChange={(mortgageRate) => onUpdate({ mortgageRate })}
            min={0}
            max={15}
            step={0.1}
            suffix="%"
            testId="input-mortgage-rate"
          />
          <p className="text-sm text-muted-foreground text-right font-mono">
            Interessi totali: €{totalInterest.toLocaleString('it-IT', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
          </p>
        </div>

        <div className="space-y-3">
          <SliderInput
            label="Durata Mutuo"
            value={inputs.mortgageTerm}
            onChange={(mortgageTerm) => onUpdate({ mortgageTerm })}
            min={5}
            max={40}
            step={1}
            postSuffix="anni"
            testId="input-mortgage-term"
          />
          <p className="text-sm text-muted-foreground text-right font-mono">
            Rata mensile: €{monthlyPayment.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </Card>

      <Card className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Costi del Mutuo</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onUpdate({
              mortgageNotaryFee: 0.5,
              mortgageProcessingFee: 1,
              mortgageAppraisal: 350,
            })}
            data-testid="button-reset-mortgage-costs"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
        </div>
        
        <div className="space-y-3">
          <SliderInput
            label="Atto Notarile Mutuo"
            value={inputs.mortgageNotaryFee}
            onChange={(mortgageNotaryFee) => onUpdate({ mortgageNotaryFee })}
            min={0}
            max={3}
            step={0.1}
            suffix="%"
            postSuffix="del mutuo"
            tooltip={tooltipContent.mortgageNotaryFee}
            testId="input-mortgage-notary-fee"
          />
          <p className="text-sm text-muted-foreground text-right font-mono">
            = €{mortgageNotaryFeeAmount.toLocaleString('it-IT', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
          </p>
        </div>

        <div className="space-y-3">
          <SliderInput
            label="Commissione Istruttoria"
            value={inputs.mortgageProcessingFee}
            onChange={(mortgageProcessingFee) => onUpdate({ mortgageProcessingFee })}
            min={0}
            max={3}
            step={0.1}
            suffix="%"
            postSuffix="del mutuo"
            tooltip={tooltipContent.mortgageProcessingFee}
            testId="input-mortgage-processing-fee"
          />
          <p className="text-sm text-muted-foreground text-right font-mono">
            = €{mortgageProcessingFeeAmount.toLocaleString('it-IT', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
          </p>
        </div>

        <div className="space-y-3">
          <SliderInput
            label="Perizia"
            value={inputs.mortgageAppraisal}
            onChange={(mortgageAppraisal) => onUpdate({ mortgageAppraisal })}
            min={100}
            max={1000}
            step={50}
            prefix="€"
            tooltip={tooltipContent.mortgageAppraisal}
            testId="input-mortgage-appraisal"
          />
        </div>

        <div className="p-4 bg-muted/50 rounded-lg space-y-2">
          <div className="flex items-center justify-between">
            <Label className="flex items-center text-base">
              Imposta Sostitutiva
              <InfoTooltip content={tooltipContent.substituteTax} />
            </Label>
            <span className="font-mono font-semibold" data-testid="text-substitute-tax">
              €{substituteTaxAmount.toLocaleString('it-IT', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            0,25% del mutuo (Prima Casa)
          </p>
        </div>
      </Card>

      <Card className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Costi di Acquisto (Prima Casa)</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onUpdate({
              sellerType: "privato",
              notaioFees: 1.5,
              buyingAgencyFeePercent: 3,
            })}
            data-testid="button-reset-purchase-costs"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
        </div>
        
        <div className="space-y-2">
          <Label className="flex items-center">
            Tipo di Venditore
            <InfoTooltip content={tooltipContent.sellerType} />
          </Label>
          <Select
            value={inputs.sellerType}
            onValueChange={(sellerType: SellerType) => onUpdate({ sellerType })}
          >
            <SelectTrigger className="w-full" data-testid="select-seller-type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="privato">Privato</SelectItem>
              <SelectItem value="impresa_nuova">Impresa (entro 4 anni dalla costruzione)</SelectItem>
              <SelectItem value="impresa_usato">Impresa (oltre 4 anni dalla costruzione)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <SliderInput
            label="Spese Notarili"
            value={inputs.notaioFees}
            onChange={(notaioFees) => onUpdate({ notaioFees })}
            min={0}
            max={5}
            step={0.1}
            suffix="%"
            postSuffix="del prezzo di vendita"
            tooltip={tooltipContent.notaioFees}
            testId="input-notaio-fees"
          />
          <p className="text-sm text-muted-foreground text-right font-mono">
            = €{notaioAmount.toLocaleString('it-IT', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
          </p>
        </div>

        <div className="space-y-3">
          <SliderInput
            label="Commissioni Agenzia (+ IVA 22%)"
            value={inputs.buyingAgencyFeePercent}
            onChange={(buyingAgencyFeePercent) => onUpdate({ buyingAgencyFeePercent })}
            min={0}
            max={10}
            step={0.5}
            suffix="%"
            postSuffix="del prezzo di vendita"
            tooltip={tooltipContent.buyingAgencyFee}
            testId="input-buying-agency-fee"
          />
          <p className="text-sm text-muted-foreground text-right font-mono">
            = €{buyingAgencyFeeWithVAT.toLocaleString('it-IT', { minimumFractionDigits: 0, maximumFractionDigits: 0 })} (IVA inclusa)
          </p>
        </div>

        {inputs.sellerType === "impresa_nuova" && (
          <div className="p-4 bg-muted/50 rounded-lg space-y-2">
            <div className="flex items-center justify-between">
              <Label className="flex items-center text-base">
                IVA
                <InfoTooltip content={tooltipContent.iva} />
              </Label>
              <span className="font-mono font-semibold" data-testid="text-iva">
                €{iva.toLocaleString('it-IT', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              4% del prezzo di vendita
            </p>
          </div>
        )}

        <div className="p-4 bg-muted/50 rounded-lg space-y-2">
          <div className="flex items-center justify-between">
            <Label className="flex items-center text-base">
              Imposta di Registro
              <InfoTooltip content={tooltipContent.impostaRegistro} />
            </Label>
            <span className="font-mono font-semibold" data-testid="text-imposta-registro">
              €{impostaRegistro.toLocaleString('it-IT', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            {inputs.sellerType === "privato" || inputs.sellerType === "impresa_usato" 
              ? "2% del valore catastale (approssimato)" 
              : "€200 fisso"}
          </p>
        </div>

        <div className="p-4 bg-muted/50 rounded-lg space-y-2">
          <div className="flex items-center justify-between">
            <Label className="flex items-center text-base">
              Imposta Catastale
              <InfoTooltip content={tooltipContent.impostaCatastale} />
            </Label>
            <span className="font-mono font-semibold" data-testid="text-imposta-catastale">
              €{impostaCatastale.toLocaleString('it-IT', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            {inputs.sellerType === "privato" ? "€50 fisso" : "€200 fisso"}
          </p>
        </div>

        <div className="p-4 bg-muted/50 rounded-lg space-y-2">
          <div className="flex items-center justify-between">
            <Label className="flex items-center text-base">
              Imposta Ipotecaria
              <InfoTooltip content={tooltipContent.impostaIpotecaria} />
            </Label>
            <span className="font-mono font-semibold" data-testid="text-imposta-ipotecaria">
              €{impostaIpotecaria.toLocaleString('it-IT', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            {inputs.sellerType === "privato" ? "€50 fisso" : "€200 fisso"}
          </p>
        </div>
      </Card>

      <Card className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Costi di Proprietà</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onUpdate({
              homeownersInsurance: 500,
              condominioFees: 1200,
              maintenanceReserve: 1.5,
              propertyAppreciation: 2,
              sellingCosts: 4,
            })}
            data-testid="button-reset-property-costs"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
        </div>

        <SliderInput
          label="Assicurazione Casa"
          value={inputs.homeownersInsurance}
          onChange={(homeownersInsurance) => onUpdate({ homeownersInsurance })}
          min={0}
          max={2000}
          step={50}
          prefix="€"
          postSuffix="/anno"
          testId="input-insurance"
        />

        <SliderInput
          label="Spese Condominiali Straordinarie"
          value={inputs.condominioFees}
          onChange={(condominioFees) => onUpdate({ condominioFees })}
          min={0}
          max={6000}
          step={100}
          prefix="€"
          postSuffix="/anno in media"
          tooltip={tooltipContent.condominio}
          testId="input-condominio"
        />

        <div className="space-y-3">
          <SliderInput
            label="Manutenzione della casa"
            value={inputs.maintenanceReserve}
            onChange={(maintenanceReserve) => onUpdate({ maintenanceReserve })}
            min={0}
            max={5}
            step={0.1}
            suffix="%"
            postSuffix="del prezzo/anno in media"
            tooltip={tooltipContent.maintenanceReserve}
            testId="input-maintenance"
          />
          <p className="text-sm text-muted-foreground text-right font-mono">
            = €{maintenanceAmount.toLocaleString('it-IT', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}/anno
          </p>
        </div>

        <div className="space-y-3">
          <SliderInput
            label="Tasso di variazione del valore dell'Immobile"
            value={inputs.propertyAppreciation}
            onChange={(propertyAppreciation) => onUpdate({ propertyAppreciation })}
            min={-5}
            max={10}
            step={0.5}
            suffix="%"
            postSuffix="media all'anno"
            tooltip={tooltipContent.propertyAppreciation}
            testId="input-appreciation"
          />
          <p className="text-sm text-muted-foreground text-right font-mono">
            = €{appreciationAmount.toLocaleString('it-IT', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}/anno
          </p>
        </div>

        <div className="space-y-3">
          <SliderInput
            label="Costi di Vendita"
            value={inputs.sellingCosts}
            onChange={(sellingCosts) => onUpdate({ sellingCosts })}
            min={0}
            max={10}
            step={0.5}
            suffix="%"
            postSuffix="del prezzo di vendita"
            tooltip={tooltipContent.sellingCosts}
            testId="input-selling-costs"
          />
          <p className="text-sm text-muted-foreground text-right font-mono">
            = €{sellingCostsAmount.toLocaleString('it-IT', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
          </p>
        </div>
      </Card>
    </div>
  );
}
