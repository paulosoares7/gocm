import { useEffect, useState } from "react";
import { mediaQuery } from "../styles/breakpoints";

// Estado reativo de uma media query (ex.: "(min-width: 1280px)").
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const list = window.matchMedia(query);
    const onChange = () => setMatches(list.matches);
    onChange();
    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

export type DrawerMode = "docked" | "overlay" | "sheet";

// Modo do painel lateral: fixo (>= xl), sobreposto (md-xl) ou bottom sheet (< md).
export function useDrawerMode(): DrawerMode {
  const isDesktop = useMediaQuery(mediaQuery.up("xl"));
  const isTablet = useMediaQuery(mediaQuery.up("md"));
  if (isDesktop) return "docked";
  return isTablet ? "overlay" : "sheet";
}
