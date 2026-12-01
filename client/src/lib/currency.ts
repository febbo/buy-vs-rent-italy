export function formatCurrency(value: number, options?: { abbreviated?: boolean }): string {
  if (options?.abbreviated) {
    if (value >= 1_000_000) {
      return `€${(value / 1_000_000).toFixed(1).replace('.', ',')}M`;
    }
    if (value >= 1_000) {
      return `€${(value / 1_000).toFixed(0)}K`;
    }
  }
  
  // European format: 250.000,56 €
  const formatted = new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
  
  return formatted;
}

export function formatPercent(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

export function parseEuropeanNumber(value: string): number {
  // Remove currency symbols and spaces
  const cleaned = value.replace(/[€\s]/g, '');
  // Replace European decimal separator (,) with dot
  const withDot = cleaned.replace(',', '.');
  // Remove thousand separators (.)
  const withoutThousands = withDot.replace(/\./g, '');
  return parseFloat(withoutThousands) || 0;
}
