// Arredonda para `decimals` casas, mesmo resultado de Number(value.toFixed(decimals)).
export function round(value: number, decimals: number): number {
  return Number(value.toFixed(decimals));
}
