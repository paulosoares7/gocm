import { ComponentType } from "react";

import { useTheme } from "../../../hooks/ThemeContext";
import { ThemeMode } from "../../../styles/theme";
import { IconButton } from "../IconButton";
import {
  IconProps,
  IconThemeDark,
  IconThemeLight,
  IconThemeSystem,
} from "../Icon";

const OPTIONS: Record<ThemeMode, { label: string; next: ThemeMode; Icon: ComponentType<IconProps> }> = {
  light: { label: "Claro", next: "dark", Icon: IconThemeLight },
  dark: { label: "Escuro", next: "system", Icon: IconThemeDark },
  system: { label: "Sistema", next: "light", Icon: IconThemeSystem },
};

// Botao unico de tema: cada clique avanca claro -> escuro -> sistema.
export function ThemeToggle() {
  const { mode, setMode } = useTheme();
  const { label, next, Icon } = OPTIONS[mode];
  const title = `Tema: ${label} (alternar para ${OPTIONS[next].label})`;

  return (
    <IconButton
      variant="outlined"
      aria-label={title}
      title={title}
      onClick={() => setMode(next)}
    >
      <Icon />
    </IconButton>
  );
}
