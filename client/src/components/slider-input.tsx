import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { InfoTooltip } from "./info-tooltip";

interface SliderInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  postSuffix?: string;
  prefix?: string;
  tooltip?: string;
  testId?: string;
}

function calculateMacroSteps(min: number, max: number): number[] {
  const range = max - min;
  let stepSize: number;

  // Determina la dimensione del macro step in base al range
  if (range <= 9) {
    stepSize = 1;
  } else if (range <= 10) {
    stepSize = 2;
  } else if (range <= 15) {
    stepSize = 3;
  } else if (range <= 50) {
    stepSize = 10;
  } else if (range <= 100) {
    stepSize = 20;
  } else if (range <= 500) {
    stepSize = 100;
  } else if (range <= 1000) {
    stepSize = 200;
  } else if (range <= 5000) {
    stepSize = 1000;
  } else if (range <= 10000) {
    stepSize = 2000;
  } else if (range <= 50000) {
    stepSize = 10000;
  } else if (range <= 100000) {
    stepSize = 20000;
  } else if (range <= 500000) {
    stepSize = 100000;
  } else {
    stepSize = 500000;
  }

  const steps: number[] = [];
  for (let i = min; i <= max; i += stepSize) {
    steps.push(i);
  }

  // Assicurati che il valore max sia incluso
  if (steps[steps.length - 1] !== max) {
    steps.push(max);
  }

  return steps;
}

function formatValue(value: number, prefix?: string, suffix?: string, postSuffix?: string): string {
  let formatted: string;

  // Formattazione europea con separatore delle migliaia
  if (value >= 1000) {
    formatted = value.toLocaleString('it-IT');
  } else {
    formatted = value.toString();
  }

  let result = formatted;
  if (prefix) result = prefix + " " + result;
  if (suffix) result = result + " " + suffix;
  if (postSuffix) result = result + " " + postSuffix;

  return result;
}

function formatCompactValue(value: number, prefix?: string, suffix?: string): string {
  let formatted: string;

  // Formattazione compatta per macro steps
  if (value >= 1000000) {
    formatted = (value / 1000000).toString().replace('.', ',') + 'M';
  } else if (value >= 1000) {
    formatted = (value / 1000).toString().replace('.', ',') + 'k';
  } else {
    formatted = value.toString();
  }

  let result = formatted;
  if (prefix) result = prefix + " " + result;
  if (suffix) result = result + " " + suffix;

  return result;
}

export function SliderInput({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  suffix,
  postSuffix,
  prefix,
  tooltip,
  testId,
}: SliderInputProps) {
  const handleSliderChange = (values: number[]) => {
    onChange(values[0]);
  };

  const macroSteps = calculateMacroSteps(min, max);
  const range = max - min;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium flex items-center">
          {label}
          {tooltip && <InfoTooltip content={tooltip} />}
        </Label>
        <div className="font-mono text-sm font-medium" data-testid={testId ? `${testId}-value` : undefined}>
          {formatValue(value, prefix, suffix, postSuffix)}
        </div>
      </div>
      <Slider
        value={[value]}
        onValueChange={handleSliderChange}
        min={min}
        max={max}
        step={step}
        className="w-full"
        data-testid={testId ? `${testId}-slider` : undefined}
      />
      {/* Container relativo per posizionamento assoluto */}
      <div className="relative w-full h-8">
        {macroSteps.map((stepValue, index) => {
          // Calcola la posizione percentuale rispetto al range
          const position = ((stepValue - min) / range) * 100;

          return (
            <div
              key={index}
              className="absolute flex flex-col items-center -translate-x-1/2"
              style={{
                left: `${position}%`,
              }}
            >
              <div className="w-px h-2 bg-muted-foreground/30 mb-1" />
              <span className="text-xs text-muted-foreground font-mono whitespace-nowrap">
                {formatCompactValue(stepValue, prefix, suffix)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}