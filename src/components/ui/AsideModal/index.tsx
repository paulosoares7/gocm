import { useContext } from "react";
import Modal from "react-modal";

import { ParticuleTable } from "../ParticuleTable";
import { PhysicalValue } from "../PhysicalValue";
import { IconClose, IconSimulationTime } from "../Icon";
import { useAsideModal } from "../../../hooks/useAsideModal";
import { ParticulesContext } from "../../../types/Types";
import { DT_MAX, DT_MIN, DT_STEP } from "../../../engine/constants";

import { CloseButton, Content, InputsContainer } from "./styles";

export function AsideModal() {
  const { setRange, range, showDisplay, handleShowDisplay } =
    useContext(ParticulesContext);

  const {
    handleTimeSimulation,
    timeSimulation,
    setTimeSimulation,
    valueX,
    valueY,
    valueM,
    valueF,
    valueA,
  } = useAsideModal();

  return (
    <Modal
      isOpen={showDisplay}
      onRequestClose={handleShowDisplay}
      overlayClassName="react-modal-overlay react-modal-overlay--aside"
      className="react-modal-content-aside"
    >
      <Content>
        <CloseButton aria-label="Fechar" onClick={handleShowDisplay}>
          <IconClose />
        </CloseButton>
        <div className="Parameters-CM">
          <h3>Parametros do CM</h3>
          <InputsContainer onSubmit={handleTimeSimulation}>
            <input type="submit" id="chkbox" />
            <div className="inputContainer">
              <label htmlFor="chkbox" title="Aplicar tempo de simulação">
                <IconSimulationTime />
              </label>

              <input
                step="0.001"
                type="number"
                value={timeSimulation}
                onChange={(e) => setTimeSimulation(e.target.value)}
                placeholder="Tempo médio"
              />
            </div>
          </InputsContainer>

          <div className="range">
            <h4>
              <i>Precisão:</i>
            </h4>
            <input
              type="range"
              min={DT_MIN}
              max={DT_MAX}
              step={DT_STEP}
              onChange={(e) => setRange(Number(e.target.value))}
            />

            <h5>
              <i className="valueRange">{range}</i>
            </h5>
          </div>
          <h3>
            <i>Informações:</i>
          </h3>
          <div className="informationCM">
            <h5>
              <i>CM:</i>
            </h5>
            <h5>
              <PhysicalValue symbol="x" value={valueX} unit="m" />
            </h5>
            <h5>
              <PhysicalValue symbol="y" value={valueY} unit="m" />
            </h5>
            <h5>
              <PhysicalValue symbol="m" value={valueM} unit="kg" />
            </h5>
            <h5>
              <PhysicalValue symbol="F" value={valueF} unit="N" />
            </h5>
            <h5>
              <PhysicalValue symbol="a" value={valueA} unit="m/s²" />
            </h5>
          </div>
        </div>
        <ParticuleTable />
      </Content>
    </Modal>
  );
}
