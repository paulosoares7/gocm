// Registro unico (Chart.js v4) de escalas, elementos e plugins usados pelos graficos.
// Os controladores (bar, line, bubble, scatter) sao registrados pelos
// componentes tipados do react-chartjs-2 v5.
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import zoomPlugin from "chartjs-plugin-zoom";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler, // preenchimento de area (energia por eixo)
  zoomPlugin // zoom por pinca (toque)
);
