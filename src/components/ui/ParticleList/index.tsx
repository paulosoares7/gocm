import { useParticleList } from "../../../hooks/useParticleList";
import { IconEdit, IconRemove } from "../Icon";
import { IconButton } from "../IconButton";
import { ParticuleForm } from "../ParticuleForm";
import { PhysicalValue } from "../PhysicalValue";
import { Card, Empty, List } from "./styles";

// Cartoes de particulas do painel lateral, com edicao inline.
export function ParticleList() {
  const {
    particules,
    editingId,
    form,
    setForm,
    startEdit,
    cancelEdit,
    saveEdit,
    removeParticule,
  } = useParticleList();

  if (particules.length === 0) {
    return <Empty>Nenhuma partícula cadastrada.</Empty>;
  }

  return (
    <List>
      {particules.map((particule) => (
        <Card key={particule.id} $color={particule.background}>
          <header>
            <h3>
              <span className="swatch" aria-hidden="true" />
              <i>{particule.nameParticule}</i>
            </h3>
            {editingId !== particule.id && (
              <div className="actions">
                <IconButton
                  aria-label={`Editar ${particule.nameParticule}`}
                  title="Editar"
                  onClick={() => startEdit(particule)}
                >
                  <IconEdit />
                </IconButton>
                <IconButton
                  variant="danger"
                  aria-label={`Remover ${particule.nameParticule}`}
                  title="Remover"
                  onClick={() => removeParticule(particule.id)}
                >
                  <IconRemove />
                </IconButton>
              </div>
            )}
          </header>

          {editingId === particule.id ? (
            <ParticuleForm
              compact
              submitLabel="Salvar"
              values={form}
              onChange={setForm}
              onSubmit={saveEdit}
              onCancel={cancelEdit}
            />
          ) : (
            <div className="values">
              <PhysicalValue symbol="x" value={particule.positionX} unit="m" />
              <PhysicalValue symbol="y" value={particule.positionY} unit="m" />
              <PhysicalValue symbol="m" value={particule.mass} unit="kg" />
              <PhysicalValue symbol="F" value={particule.force} unit="N" />
              <PhysicalValue symbol="θ" value={particule.degrees} unit="°" />
            </div>
          )}
        </Card>
      ))}
    </List>
  );
}
