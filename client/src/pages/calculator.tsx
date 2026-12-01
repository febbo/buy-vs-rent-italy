import { useState, useEffect, useMemo } from "react";
import { KpiBanner } from "@/components/kpi-banner";
import { BuyingInputs } from "@/components/buying-inputs";
import { RentingInputs } from "@/components/renting-inputs";
import { BreakdownView } from "@/components/breakdown-view";
import { SliderInput } from "@/components/slider-input";
import { ThemeToggle } from "@/components/theme-toggle";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { defaultCalculatorInputs, type CalculatorInput } from "@shared/schema";
import { calculateRentVsBuy } from "@/lib/calculations";

const STORAGE_KEY = "italy-rent-vs-buy-inputs";

export default function Calculator() {
  const [inputs, setInputs] = useState<CalculatorInput>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Merge with defaults to ensure all new fields exist
        const merged = { ...defaultCalculatorInputs, ...parsed };
        // Ensure sellerType is valid
        if (!merged.sellerType || !['privato', 'impresa_nuova', 'impresa_usato'].includes(merged.sellerType)) {
          merged.sellerType = 'privato';
        }
        return merged;
      } catch {
        localStorage.removeItem(STORAGE_KEY);
        return defaultCalculatorInputs;
      }
    }
    return defaultCalculatorInputs;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(inputs));
  }, [inputs]);

  const updateInputs = (updates: Partial<CalculatorInput>) => {
    setInputs((prev) => ({ ...prev, ...updates }));
  };

  const result = useMemo(() => calculateRentVsBuy(inputs), [inputs]);

  return (
    <div className="min-h-screen bg-background">
      <KpiBanner
        buyingSaves={result.comparison.buyingSaves}
        savings={result.comparison.savings}
        years={inputs.yearsInHome}
      />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Calcolatore Affitto vs Acquisto Italia</h1>
            <p className="text-muted-foreground mt-1">
              Confronta i costi dell'affitto e dell'acquisto di una prima casa in Italia
            </p>
          </div>
          <ThemeToggle />
        </div>

        <div className="mb-8">
          <Card className="p-6">
            <SliderInput
              label="Per quanti anni pensi di vivere in questa casa?"
              value={inputs.yearsInHome}
              onChange={(yearsInHome) => updateInputs({ yearsInHome })}
              min={1}
              max={40}
              step={1}
              postSuffix="anni"
              testId="input-years-in-home"
            />
          </Card>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3">
            <Tabs defaultValue="buying" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6 sticky top-[150px] z-50 ">
                <TabsTrigger value="buying" data-testid="tab-buying-inputs" className="border border-transparent data-[state=active]:border-border ">Costi di Acquisto</TabsTrigger>
                <TabsTrigger value="renting" data-testid="tab-renting-inputs" className="border border-transparent data-[state=active]:border-border">Costi di Affitto</TabsTrigger>
              </TabsList>
              
              <TabsContent value="buying">
                <BuyingInputs inputs={inputs} onUpdate={updateInputs} />
              </TabsContent>
              
              <TabsContent value="renting">
                <RentingInputs inputs={inputs} onUpdate={updateInputs} />
              </TabsContent>
            </Tabs>
          </div>

          <div className="lg:col-span-2">
            <div className="sticky top-[150px]">
              <BreakdownView result={result} inputs={inputs} />
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t">
          <p className="text-xs text-muted-foreground text-center max-w-3xl mx-auto">
            <strong>Disclaimer:</strong> Questo strumento fornisce solo stime e non costituisce consulenza finanziaria. 
            Le regole fiscali italiane possono variare in base al comune e alla situazione personale. Consultare un 
            consulente finanziario locale o un commercialista per una guida personalizzata. I dati sono a scopo 
            illustrativo e basati su ipotesi tipiche.
          </p>
        </div>
      </div>
    </div>
  );
}
