import { NavLink } from "react-router-dom";
import { CHART_ROUTES, navLinkClass } from "../../../routes/navigation";
import { Bar } from "./styles";

// Navegacao entre graficos para telas moveis (< md); oculta a partir de 768px.
export function BottomNav() {
  return (
    <Bar aria-label="Gráficos">
      {CHART_ROUTES.map(({ to, label, short, Icon }) => (
        <NavLink key={to} to={to} className={navLinkClass} aria-label={label}>
          <Icon />
          <span aria-hidden="true">{short}</span>
        </NavLink>
      ))}
    </Bar>
  );
}
