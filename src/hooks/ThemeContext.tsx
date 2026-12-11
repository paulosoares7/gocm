import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import {
  palettes,
  ResolvedTheme,
  ThemeMode,
  ThemePalette,
} from "../styles/theme";
import { loadJSON, saveJSON, STORAGE_KEYS } from "../utils/storage";

const DEFAULT_MODE: ThemeMode = "light";
const DARK_QUERY = "(prefers-color-scheme: dark)";
const MODES: ThemeMode[] = ["light", "dark", "system"];

interface ThemeContextData {
  mode: ThemeMode; // escolha do usuario
  resolved: ResolvedTheme; // tema efetivamente aplicado
  palette: ThemePalette;
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextData>({} as ThemeContextData);

function loadMode(): ThemeMode {
  const stored = loadJSON<ThemeMode>(STORAGE_KEYS.THEME, DEFAULT_MODE);
  return MODES.includes(stored) ? stored : DEFAULT_MODE;
}

function systemTheme(): ResolvedTheme {
  return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(loadMode);
  const [system, setSystem] = useState<ResolvedTheme>(systemTheme);

  // Acompanha mudancas do tema do sistema operacional.
  useEffect(() => {
    const media = window.matchMedia(DARK_QUERY);
    const onChange = () => setSystem(media.matches ? "dark" : "light");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const resolved = mode === "system" ? system : mode;

  // As variaveis CSS de cada tema ficam em GlobalStyle, selecionadas por data-theme.
  // Layout effect: aplica antes da pintura, evitando piscar o tema errado.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = resolved;
  }, [resolved]);

  const value = useMemo(
    () => ({
      mode,
      resolved,
      palette: palettes[resolved],
      setMode: (next: ThemeMode) => {
        setModeState(next);
        saveJSON(STORAGE_KEYS.THEME, next);
      },
    }),
    [mode, resolved]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
