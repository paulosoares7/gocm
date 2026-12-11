import { useCallback, useEffect, useRef } from "react";
import { usePlayback } from "../../../hooks/PlaybackContext";
import { useGhostTrajectory } from "../../../hooks/useGhostTrajectory";
import { useResizeObserver } from "../../../hooks/useResizeObserver";
import { useSceneModel } from "../../../hooks/useSceneModel";
import { ChartFrame } from "../../../styles/chartLayout";
import { ChartPanel } from "../../ui/ChartPanel";
import { GhostControls } from "../../ui/GhostControls";
import { drawScene } from "./drawScene";

// Cena animada em Canvas 2D: particulas, CM, trilha, vetores v e a e a
// trajetoria de referencia. Redesenha a cada tique do relogio da reproducao
// (requestAnimationFrame no PlaybackProvider), sem re-renderizar o React.
export function SimulationScene() {
  const ghost = useGhostTrajectory();
  const model = useSceneModel(ghost.ghost);
  const { clock } = usePlayback();
  const { ref, width, height } = useResizeObserver<HTMLDivElement>();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || width <= 0 || height <= 0) return;

    // Resolucao nativa da tela (nitidez em telas de alta densidade).
    const dpr = window.devicePixelRatio || 1;
    const w = Math.round(width * dpr);
    const h = Math.round(height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawScene(ctx, model, { width, height }, clock.get());
  }, [model, width, height, clock]);

  useEffect(() => {
    draw();
    return clock.subscribe(draw);
  }, [clock, draw]);

  return (
    <ChartPanel title="Cena animada" actions={<GhostControls {...ghost} />}>
      <ChartFrame ref={ref}>
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Animação das partículas e do centro de massa"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        />
      </ChartFrame>
    </ChartPanel>
  );
}
