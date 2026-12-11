// Arredonda para `decimals` casas, mesmo resultado de Number(value.toFixed(decimals)).
export function round(value: number, decimals: number): number {
  return Number(value.toFixed(decimals));
}

// Numero no formato pt-BR (virgula decimal), com ate `digits` casas.
export function formatNumber(value: number, digits = 2): string {
  return value.toLocaleString("pt-BR", { maximumFractionDigits: digits });
}

// Grandeza com simbolo e unidade, ex.: "F = 12,5 N".
export function formatQuantity(symbol: string, value: number, unit: string, digits = 2): string {
  return `${symbol} = ${formatNumber(value, digits)} ${unit}`;
}
