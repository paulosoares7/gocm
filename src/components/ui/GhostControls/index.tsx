import type { GhostTrajectory } from "../../../hooks/useGhostTrajectory";
import { IconButton } from "../IconButton";
import { IconClearReference, IconSaveReference } from "../Icon";
import { Group, Legend } from "./styles";

type GhostControlsProps = Pick<GhostTrajectory, "hasGhost" | "saveReference" | "clearReference">;

// Salvar / limpar a trajetoria de referencia (fantasma).
export function GhostControls({ hasGhost, saveReference, clearReference }: GhostControlsProps) {
  return (
    <Group role="group" aria-label="Trajetória de referência">
      {hasGhost && <Legend>Referência</Legend>}
      <IconButton
        variant="outlined"
        aria-label="Salvar trajetória atual como referência"
        title="Salvar trajetória atual como referência"
        onClick={saveReference}
      >
        <IconSaveReference />
      </IconButton>
      <IconButton
        variant="danger"
        aria-label="Remover trajetória de referência"
        title="Remover trajetória de referência"
        onClick={clearReference}
        disabled={!hasGhost}
      >
        <IconClearReference />
      </IconButton>
    </Group>
  );
}
