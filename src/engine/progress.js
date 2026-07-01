import { getRecord } from './srsEngine'

// Una tarjeta se considera "dominada" tras sobrevivir dos calificaciones
// exitosas seguidas sin resetear (repetitions >= 2 en el registro SM-2).
const MASTERY_REPETITIONS = 2

export function deckProgress(deck) {
  const total = deck.cards.length
  let vistas = 0
  const porNivel = {}

  for (const card of deck.cards) {
    const record = getRecord(card.id)
    const nivelStats = porNivel[card.nivel] || { total: 0, dominadas: 0 }
    nivelStats.total += 1
    if (record) {
      vistas += 1
      if (record.repetitions >= MASTERY_REPETITIONS) nivelStats.dominadas += 1
    }
    porNivel[card.nivel] = nivelStats
  }

  return {
    total,
    vistas,
    porNivel: Object.entries(porNivel)
      .map(([nivel, stats]) => ({ nivel: Number(nivel), ...stats }))
      .sort((a, b) => a.nivel - b.nivel),
  }
}
