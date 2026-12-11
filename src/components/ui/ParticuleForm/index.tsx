import { FormEvent } from "react";
import { ParticuleForm as ParticuleFormValues } from "../../../utils/particule";
import { Container } from "./styles";

interface FieldConfig {
  name: keyof ParticuleFormValues;
  placeholder: string;
  short: string; // rotulo visivel na variante compacta
  numeric: boolean;
}

const FIELDS: FieldConfig[] = [
  { name: "nameParticule", placeholder: "Nome da partícula", short: "Nome", numeric: false },
  { name: "positionX", placeholder: "Posição em x (m)", short: "x (m)", numeric: true },
  { name: "positionY", placeholder: "Posição em y (m)", short: "y (m)", numeric: true },
  { name: "force", placeholder: "Força externa atuante (N)", short: "F (N)", numeric: true },
  {
    name: "degrees",
    placeholder: "Grau de inclinação da força aplicada em relação a x",
    short: "θ (°)",
    numeric: true,
  },
  { name: "mass", placeholder: "Massa da partícula (Kg)", short: "m (kg)", numeric: true },
];

interface ParticuleFormProps {
  title?: string;
  submitLabel: string;
  values: ParticuleFormValues;
  onChange: (values: ParticuleFormValues) => void;
  onSubmit: (event: FormEvent) => void;
  onCancel: () => void;
  compact?: boolean; // edicao inline no cartao do painel lateral
}

// Formulario unico de particula: modal de criacao e edicao inline.
export function ParticuleForm({
  title,
  submitLabel,
  values,
  onChange,
  onSubmit,
  onCancel,
  compact = false,
}: ParticuleFormProps) {
  return (
    <Container onSubmit={onSubmit} $compact={compact}>
      {title && (
        <h2>
          <i>{title}</i>
        </h2>
      )}

      <div className="fields">
        {FIELDS.map(({ name, placeholder, short, numeric }) => (
          <label key={name} className={name === "nameParticule" ? "full" : undefined}>
            {compact && <span>{short}</span>}
            <input
              name={name}
              type={numeric ? "number" : "text"}
              step={numeric ? ".00001" : undefined}
              inputMode={numeric ? "decimal" : undefined}
              placeholder={compact ? undefined : placeholder}
              aria-label={placeholder}
              value={values[name]}
              onChange={(event) => onChange({ ...values, [name]: event.target.value })}
            />
          </label>
        ))}
      </div>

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
