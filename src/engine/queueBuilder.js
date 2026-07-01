import { getRecord, isDue, getDirectPrerequisites, MAX_CASCADE_DEPTH } from './srsEngine'

export const NEW_BATCH_SIZE = 12

function matchesFilter(card, projectFilter) {
  return !projectFilter || card.proyecto_origen === projectFilter
}

export function dueCountsByDeck(decks, projectFilter) {
  const today = new Date().toISOString().slice(0, 10)
  return decks.map((deck) => {
    const dueCount = deck.cards.filter(
      (c) => matchesFilter(c, projectFilter) && isDue(getRecord(c.id), today)
    ).length
    return { deck, dueCount }
  })
}

// Tarjetas nuevas listas para introducirse: sin registro SRS, ordenadas por
// nivel ascendente, y solo si todos sus prerequisitos ya fueron vistos.
function pickNewBatch(allCards, projectFilter, size = NEW_BATCH_SIZE) {
  const candidates = allCards
    .filter((c) => matchesFilter(c, projectFilter) && !getRecord(c.id))
    .sort((a, b) => a.nivel - b.nivel || a.id.localeCompare(b.id))

  const batch = []
  for (const card of candidates) {
    if (batch.length >= size) break
    const prereqsSeen = (card.prerequisito || []).every((id) => getRecord(id) !== null)
    if (prereqsSeen) batch.push(card)
  }
  return batch
}

export function buildSessionQueue({ decks, projectFilter }) {
  const allCards = decks.flatMap((d) => d.cards)
  const today = new Date().toISOString().slice(0, 10)

  const dueItems = allCards
    .filter((c) => matchesFilter(c, projectFilter) && isDue(getRecord(c.id), today))
    .map((c) => ({ cardId: c.id, kind: 'review', cascadeDepth: 0 }))

  const newItems = pickNewBatch(allCards, projectFilter).map((c) => ({
    cardId: c.id,
    kind: 'new',
    cascadeDepth: 0,
  }))

  return [...dueItems, ...newItems]
}

// Al fallar una tarjeta, arma los items de cascada para sus prerequisitos
// directos (si no se supera la profundidad máxima).
export function buildCascadeItems(card, cardsById, currentDepth) {
  const nextDepth = currentDepth + 1
  if (nextDepth > MAX_CASCADE_DEPTH) return []
  return getDirectPrerequisites(card, cardsById).map((prereq) => ({
    cardId: prereq.id,
    kind: 'cascade',
    cascadeDepth: nextDepth,
  }))
}
