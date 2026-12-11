import { useContext } from "react";
import Modal from "react-modal";
import { ParticulesContext } from "../../../types/Types";
import { useNewParticuleModalActions } from "../../../hooks/useNewParticuleModalActions";
import { ParticuleForm } from "../ParticuleForm";

// Modal de criacao de particula (a edicao e feita inline no painel lateral).
export function NewPartículeModal() {
  const { isParticuleModalOpen, handleCloseNewParticuleModal } =
    useContext(ParticulesContext);

  const { createForm, setCreateForm, handleCreateNewParticule } =
    useNewParticuleModalActions();

  return (
    <Modal
      isOpen={isParticuleModalOpen}
      onRequestClose={handleCloseNewParticuleModal}
      overlayClassName="react-modal-overlay"
      className="react-modal-content"
    >
      <ParticuleForm
        title="Adicionar partícula"
        submitLabel="Cadastrar dados"
        values={createForm}
        onChange={setCreateForm}
        onSubmit={handleCreateNewParticule}
        onCancel={handleCloseNewParticuleModal}
      />
    </Modal>
  );
}
