import { projectOrigins } from '../data/decks'

export default function FiltroProyecto({ value, onChange }) {
  return (
    <select
      className="filtro-proyecto"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Filtrar por proyecto"
    >
      <option value="">Todos los proyectos</option>
      {projectOrigins.map((p) => (
        <option key={p} value={p}>
          {p}
        </option>
      ))}
    </select>
  )
}
