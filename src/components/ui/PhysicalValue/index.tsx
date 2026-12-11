interface PhysicalValueProps {
  symbol: string;
  value: number | string;
  unit: string;
}

// Grandeza fisica com simbolo e unidade, ex.: "x: 1.5 m".
export function PhysicalValue({ symbol, value, unit }: PhysicalValueProps) {
  return (
    <i>
      {symbol}: {value} {unit}
    </i>
  );
}
