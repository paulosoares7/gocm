import { Container, List } from "./styles";
import { BiEditAlt, BiTrashAlt } from "react-icons/bi";
import { useParticuleTable } from "../../../hooks/useParticuleTable";
import { PhysicalValue } from "../PhysicalValue";
import { useContext } from "react";
import { ParticulesContext } from "../../../types/Types";
import { IconButton } from "../IconButton";

export function ParticuleTable() {
  const { particules } = useContext(ParticulesContext);
  const { editParticule, removeParticule } = useParticuleTable();

  const actions = [
    { label: "Editar", icon: <BiEditAlt />, onClick: editParticule, variant: "ghost" as const },
    { label: "Remover", icon: <BiTrashAlt />, onClick: removeParticule, variant: "danger" as const },
  ];

  return (
    <Container>
      {particules.map((particule) => (
        <List key={particule.id} isBackground={particule.background}>
          <table>
            <thead>
              <tr>
                <th>
                  <h3 className="particuleColor">
                    <i>{particule.nameParticule}</i>
                  </h3>
                </th>
                <th>
                  <div className="buttonContainer">
                    {actions.map(({ label, icon, onClick, variant }) => (
                      <IconButton
                        key={label}
                        aria-label={label}
                        variant={variant}
                        onClick={() => onClick(particule.id)}
                      >
                        {icon}
                      </IconButton>
                    ))}
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <PhysicalValue symbol="x" value={particule.positionX} unit="m" />
                </td>
                <td>
                  <PhysicalValue symbol="y" value={particule.positionY} unit="m" />
                </td>
              </tr>
              <tr>
                <td>
                  <PhysicalValue symbol="m" value={particule.mass} unit="kg" />
                </td>
                <td>
                  <PhysicalValue symbol="F" value={particule.force} unit="N" />
                </td>
              </tr>
            </tbody>
          </table>
        </List>
      ))}
    </Container>
  );
}
