import { useCenterOfMassPanel } from "../../../hooks/useCenterOfMassPanel";
import { IconSimulationTime } from "../Icon";
import { PhysicalValue } from "../PhysicalValue";
import { Section, InfoGrid, TimeForm } from "./centerOfMassStyles";

// Aba "Centro de massa": tempo de simulacao e grandezas do CM.
// O passo dt fica na barra de reproducao (PlaybackBar).
export function CenterOfMassTab() {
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
