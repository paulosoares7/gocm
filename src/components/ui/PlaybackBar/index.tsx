import { useContext } from "react";
import { usePlayback, usePlaybackTime } from "../../../hooks/PlaybackContext";
import { ParticulesContext } from "../../../types/Types";
import { DT_MAX, DT_MIN, DT_STEP } from "../../../engine/constants";
import { formatNumber } from "../../../utils/format";
import { IconButton } from "../IconButton";
import { IconPause, IconPlay, IconReset, IconStep } from "../Icon";
import { Bar, Controls, DtControl, Readout, Timeline } from "./styles";

// Barra de reproducao: Play/Pause, Passo, Reset, linha do tempo e passo dt do Verlet.
export function PlaybackBar() {
  const { playing, duration, toggle, step, reset, seek } = usePlayback();
  const { range, setRange } = useContext(ParticulesContext);
  const time = usePlaybackTime();
  const empty = duration <= 0;
  const toggleLabel = playing ? "Pausar" : "Reproduzir";

  return (
    <Bar aria-label="Reprodução da simulação">
      <Controls role="toolbar" aria-label="Controles de reprodução">
        <IconButton
          variant="outlined"
          className="playToggle"
          aria-label={toggleLabel}
          title={toggleLabel}
          onClick={toggle}
          disabled={empty}
        >
          {playing ? <IconPause /> : <IconPlay />}
        </IconButton>
        <IconButton
          variant="outlined"
          aria-label="Avançar um passo (dt)"
          title="Avançar um passo (dt)"
          onClick={step}
          disabled={empty || time >= duration}
        >
          <IconStep />
        </IconButton>
        <IconButton
          variant="outlined"
          aria-label="Reiniciar"
          title="Reiniciar"
          onClick={reset}
          disabled={empty}
        >
          <IconReset />
        </IconButton>
      </Controls>

      <Timeline>
        <input
          type="range"
          min={0}
          max={duration}
          step="any"
          value={time}
          disabled={empty}
          aria-label="Instante da reprodução (s)"
          onChange={(e) => seek(Number(e.target.value))}
        />
        <Readout aria-live="off">
          t = {formatNumber(time, 2)} <small>/ {formatNumber(duration, 2)} s</small>
        </Readout>
      </Timeline>

      <DtControl title="Passo de integração do Verlet">
        dt
        <input
          type="range"
          min={DT_MIN}
          max={DT_MAX}
          step={DT_STEP}
          value={range}
          onChange={(e) => setRange(Number(e.target.value))}
        />
        <Readout>{formatNumber(range, 2)} s</Readout>
      </DtControl>
    </Bar>
  );
}
