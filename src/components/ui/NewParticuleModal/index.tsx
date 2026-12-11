import { useContext } from "react";
import Modal from "react-modal";
import { ParticulesContext } from "../../../types/Types";
import { useNewParticuleModalActions } from "../../../hooks/useNewParticuleModalActions";
import { ParticuleForm } from "../ParticuleForm";

// Modal de particula: o mesmo formulario serve para criar e para editar.
export function NewPartículeModal() {
  const {
    isParticuleModalOpen,
    handleCloseNewParticuleModal,
    isEdit,
    editForm,
    setEditForm,
    handleEditOldParticule,
  } = useContext(ParticulesContext);

  const { createForm, setCreateForm, handleCreateNewParticule, handleCancelEdit } =
    useNewParticuleModalActions();

  const formProps = isEdit
    ? {
        title: "Editar partícula",
        submitLabel: "Atualizar dados",
        values: editForm,
        onChange: setEditForm,
        onSubmit: handleEditOldParticule,
        onCancel: handleCancelEdit,
      }
    : {
        title: "Adicionar partícula",
        submitLabel: "Cadastrar dados",
        values: createForm,
        onChange: setCreateForm,
        onSubmit: handleCreateNewParticule,
        onCancel: handleCloseNewParticuleModal,
      };

  return (
    <Modal
      isOpen={isParticuleModalOpen}
      onRequestClose={formProps.onCancel}
      overlayClassName="react-modal-overlay"
      className="react-modal-content"
    >
      <ParticuleForm {...formProps} />
    </Modal>
  );
}
