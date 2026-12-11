import { VectorKind, VectorVisibility } from "../../../hooks/useVectorVisibility";
import { cssVar } from "../../../styles/theme";
import { Chip, Group } from "./styles";

const ITEMS: { kind: VectorKind; label: string; color: string; opacity?: number }[] = [
  { kind: "forces", label: "Forças", color: cssVar.force, opacity: 0.6 },
  { kind: "resultant", label: "Resultante", color: cssVar.force },
  { kind: "acceleration", label: "Aceleração", color: cssVar.acceleration },
  { kind: "polygon", label: "Polígono", color: cssVar.force, opacity: 0.8 },
];

interface VectorTogglesProps {
  visibility: VectorVisibility;
  onToggle: (kind: VectorKind) => void;
}

// Seletores dos vetores desenhados no grafico do CM.
export function VectorToggles({ visibility, onToggle }: VectorTogglesProps) {
  return (
    <Group role="group" aria-label="Vetores exibidos">
      {ITEMS.map(({ kind, label, color, opacity }) => (
        <Chip
          key={kind}
          aria-pressed={visibility[kind]}
          $active={visibility[kind]}
          $color={color}
          $opacity={opacity}
          onClick={() => onToggle(kind)}
        >
          {label}
        </Chip>
      ))}
    </Group>
  );
}
