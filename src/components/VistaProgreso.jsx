import { decks } from '../data/decks'
import { deckProgress } from '../engine/progress'

export default function VistaProgreso() {
  return (
    <div className="vista-progreso">
      <h2>Progreso</h2>
      {decks.map((deck) => {
        const { total, vistas, porNivel } = deckProgress(deck)
        const pct = total ? Math.round((vistas / total) * 100) : 0
        return (
          <section className="deck-progreso" key={deck.id}>
            <div className="deck-progreso-header">
              <span>{deck.nombre}</span>
              <span>
                {vistas}/{total}
              </span>
            </div>
            <div className="barra">
              <div className="barra-fill" style={{ width: `${pct}%` }} />
            </div>
            <ul className="niveles">
              {porNivel.map(({ nivel, total: totalNivel, dominadas }) => (
                <li key={nivel}>
                  Nivel {nivel}: {dominadas}/{totalNivel} dominadas
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
