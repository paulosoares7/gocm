import { useContext } from "react";

import { useCenterOfMassPanel } from "../../../hooks/useCenterOfMassPanel";
import { ParticulesContext } from "../../../types/Types";
import { DT_MAX, DT_MIN, DT_STEP } from "../../../engine/constants";
import { IconSimulationTime } from "../Icon";
import { PhysicalValue } from "../PhysicalValue";
import { Section, InfoGrid, TimeForm } from "./centerOfMassStyles";

// Aba "Centro de massa": tempo de simulacao, precisao (dt) e grandezas do CM.
export function CenterOfMassTab() {
  const { setRange, range } = useContext(ParticulesContext);
  const {
    handleTimeSimulation,
    timeSimulation,
    setTimeSimulation,
    valueX,
    valueY,
    valueM,
    valueF,
    valueA,
  } = useCenterOfMassPanel();

  return (
    <>
      <Section>
        <h3>Tempo de simulação</h3>
        <TimeForm onSubmit={handleTimeSimulation}>
          <input
            step="0.001"
            type="number"
            inputMode="decimal"
            value={timeSimulation}
            onChange={(e) => setTimeSimulation(e.target.value)}
            placeholder="Tempo médio (s)"
            aria-label="Tempo de simulação (s)"
          />
          <button type="submit" aria-label="Aplicar tempo de simulação" title="Aplicar">
            <IconSimulationTime />
          </button>
        </TimeForm>
      </Section>

      <Section>
        <h3>
          <label htmlFor="cm-precision">Precisão (dt)</label>
          <output htmlFor="cm-precision">{range}</output>
        </h3>
        <input
          id="cm-precision"
          type="range"
          min={DT_MIN}
          max={DT_MAX}
          step={DT_STEP}
          value={range}
          onChange={(e) => setRange(Number(e.target.value))}
        />
      </Section>

      <Section>
        <h3>Informações do CM</h3>
        <InfoGrid>
          <PhysicalValue symbol="x" value={valueX} unit="m" />
          <PhysicalValue symbol="y" value={valueY} unit="m" />
          <PhysicalValue symbol="m" value={valueM} unit="kg" />
          <PhysicalValue symbol="F" value={valueF} unit="N" />
          <PhysicalValue symbol="a" value={valueA} unit="m/s²" />
        </InfoGrid>
      </Section>
    </>
  );
}
