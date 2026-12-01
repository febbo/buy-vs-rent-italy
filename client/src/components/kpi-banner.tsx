import { formatCurrency } from "@/lib/currency";
import { TrendingDown, TrendingUp } from "lucide-react";

interface KpiBannerProps {
  buyingSaves: boolean;
  savings: number;
  years: number;
}

export function KpiBanner({ buyingSaves, savings, years }: KpiBannerProps) {
  const action = buyingSaves ? "Acquistare" : "Affittare";
  const bgGradient = buyingSaves
    ? "bg-gradient-to-r from-chart-2 to-emerald-600"
    : "bg-gradient-to-r from-primary to-blue-600";

  return (
    <div
      className={`sticky top-0 z-10 ${bgGradient} text-white shadow-lg`}
      data-testid="kpi-banner"
    >
      <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        <div className="flex items-center justify-center gap-3">
          <div className="text-center">
            <p className="text-xl md:text-4xl font-bold tracking-tight font-mono">
              {action} ti farà risparmiare {formatCurrency(savings, { abbreviated: true })}
            </p>
            <p className="text-lg md:text-xl opacity-90 mt-1">
              in {years} {years === 1 ? "anno" : "anni"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
