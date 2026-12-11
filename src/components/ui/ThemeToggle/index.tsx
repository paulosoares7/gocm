import { ReactNode } from "react";
import { FiMonitor, FiMoon, FiSun } from "react-icons/fi";

import { useTheme } from "../../../hooks/ThemeContext";
import { ThemeMode } from "../../../styles/theme";
import { Option, Toggle } from "./styles";

const OPTIONS: { mode: ThemeMode; label: string; icon: ReactNode }[] = [
  { mode: "light", label: "Claro", icon: <FiSun /> },
  { mode: "dark", label: "Escuro", icon: <FiMoon /> },
  { mode: "system", label: "Sistema", icon: <FiMonitor /> },
];

// Seletor de tema: claro, escuro ou seguir o sistema operacional.
export function ThemeToggle() {
  const { mode, setMode } = useTheme();

  return (
    <Toggle role="radiogroup" aria-label="Tema">
      {OPTIONS.map(({ mode: option, label, icon }) => (
        <Option
          key={option}
          role="radio"
          aria-checked={mode === option}
          aria-label={label}
          title={label}
          $isActive={mode === option}
          onClick={() => setMode(option)}
        >
          {icon}
          <span>{label}</span>
        </Option>
      ))}
    </Toggle>
  );
}
