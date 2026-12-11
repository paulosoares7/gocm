import { FormEvent } from "react";
import { ParticuleForm as ParticuleFormValues } from "../../../utils/particule";
import { Container } from "./styles";

interface FieldConfig {
  name: keyof ParticuleFormValues;
  placeholder: string;
  numeric: boolean;
}

const FIELDS: FieldConfig[] = [
  { name: "nameParticule", placeholder: "Nome da partícula", numeric: false },
  { name: "positionX", placeholder: "Posição em x (m)", numeric: true },
  { name: "positionY", placeholder: "Posição em y (m)", numeric: true },
  { name: "force", placeholder: "Força externa atuante (N)", numeric: true },
  {
    name: "degrees",
    placeholder: "Grau de inclinação da força aplicada em relação a x",
    numeric: true,
  },
  { name: "mass", placeholder: "Massa da partícula (Kg)", numeric: true },
];

interface ParticuleFormProps {
  title: string;
  submitLabel: string;
  values: ParticuleFormValues;
  onChange: (values: ParticuleFormValues) => void;
  onSubmit: (event: FormEvent) => void;
  onCancel: () => void;
}

// Formulario unico de particula, usado tanto para criar quanto para editar.
export function ParticuleForm({
  title,
  submitLabel,
  values,
  onChange,
  onSubmit,
  onCancel,
}: ParticuleFormProps) {
  return (
    <Container onSubmit={onSubmit}>
      <h2>
        <i>{title}</i>
      </h2>

      {FIELDS.map(({ name, placeholder, numeric }) => (
        <input
          key={name}
          name={name}
          type={numeric ? "number" : "text"}
          step={numeric ? ".00001" : undefined}
          inputMode={numeric ? "decimal" : undefined}
          placeholder={placeholder}
          aria-label={placeholder}
          value={values[name]}
          onChange={(event) => onChange({ ...values, [name]: event.target.value })}
        />
      ))}

      <div className="buttonBox">
        <button type="submit">
          <h5>{submitLabel}</h5>
        </button>
        <button type="button" onClick={onCancel}>
          <h5>Cancelar</h5>
        </button>
      </div>
    </Container>
  );
}
