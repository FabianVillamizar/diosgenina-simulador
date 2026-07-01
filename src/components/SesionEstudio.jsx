import { useState } from 'react'
import { cardsById } from '../data/decks'
import { rateCard } from '../engine/srsEngine'
import { buildCascadeItems } from '../engine/queueBuilder'
import { markToday } from '../engine/streak'
import Tarjeta from './Tarjeta'

export default function SesionEstudio({ initialQueue, onFinish }) {
  const [queue, setQueue] = useState(initialQueue)
  const [gradedCount, setGradedCount] = useState(0)

  if (queue.length === 0) {
    return (
      <div className="sesion sesion-fin">
        <h2>Sesión completada</h2>
        <p>
          Repasaste {gradedCount} tarjeta{gradedCount === 1 ? '' : 's'}.
        </p>
        <button className="btn-primary" onClick={onFinish}>
          Volver a Hoy
        </button>
      </div>
    )
  }

  const current = queue[0]
  const card = cardsById[current.cardId]

  function handleGrade(grade) {
    const { triggersCascade } = rateCard(card.id, grade)
    markToday()

    let rest = queue.slice(1)
    if (triggersCascade) {
      const cascadeItems = buildCascadeItems(card, cardsById, current.cascadeDepth)
      rest = [...cascadeItems, ...rest]
    }

    setGradedCount((n) => n + 1)
    setQueue(rest)
  }

  return (
    <div className="sesion">
      <div className="sesion-barra">
        <span>
          Quedan {queue.length} tarjeta{queue.length === 1 ? '' : 's'}
        </span>
        <button className="btn-salir" onClick={onFinish}>
          Salir
        </button>
      </div>
      <Tarjeta
        key={card.id}
        card={card}
        isCascade={current.kind === 'cascade'}
        onGrade={handleGrade}
      />
    </div>
  )
}
