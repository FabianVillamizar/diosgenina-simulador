import { decks } from '../data/decks'
import { dueCountsByDeck, buildSessionQueue } from '../engine/queueBuilder'
import Racha from './Racha'

export default function PantallaHoy({ projectFilter, onStart }) {
  const breakdown = dueCountsByDeck(decks, projectFilter)
  const totalDue = breakdown.reduce((sum, b) => sum + b.dueCount, 0)
  const sessionQueue = buildSessionQueue({ decks, projectFilter })
  const hasWork = sessionQueue.length > 0

  return (
    <div className="pantalla-hoy">
      <section className="resumen-hoy">
        <h2>Hoy</h2>
        {totalDue === 0 ? (
          <p className="muted">No tienes tarjetas vencidas.</p>
        ) : (
          <p>
            {totalDue} tarjeta{totalDue === 1 ? '' : 's'} vencen hoy
          </p>
        )}
        <ul className="deck-breakdown">
          {breakdown
            .filter((b) => b.dueCount > 0)
            .map(({ deck, dueCount }) => (
              <li key={deck.id}>
                <span>{deck.nombre}</span>
                <span className="badge">{dueCount}</span>
              </li>
            ))}
        </ul>
        <button
          className="btn-primary btn-grande"
          onClick={() => hasWork && onStart(sessionQueue)}
          disabled={!hasWork}
        >
          Empezar repaso
        </button>
        {!hasWork && (
          <p className="muted">Todo al día. Vuelve mañana o cambia el filtro de proyecto.</p>
        )}
      </section>
      <Racha />
    </div>
  )
}
