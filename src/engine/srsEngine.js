// Motor SM-2 minimalista. Cada tarjeta se agenda de forma independiente y se
// persiste en localStorage bajo la clave `srs:{id}`.

export const GRADES = { AGAIN: 0, HARD: 3, EASY: 5 }

export const MAX_CASCADE_DEPTH = 3

function storageKey(cardId) {
  return `srs:${cardId}`
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

function addDays(isoDate, days) {
  const d = new Date(`${isoDate}T00:00:00`)
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}

export function getRecord(cardId) {
  const raw = localStorage.getItem(storageKey(cardId))
  return raw ? JSON.parse(raw) : null
}

function saveRecord(cardId, record) {
  localStorage.setItem(storageKey(cardId), JSON.stringify(record))
  return record
}

export function isDue(record, today = todayISO()) {
  if (!record) return false
  return record.nextReview <= today
}

// Aplica el algoritmo SM-2 estándar mapeando los 3 botones a los grados 0/3/5.
function computeNext(prev, grade) {
  const prevEF = prev?.easeFactor ?? 2.5
  const prevReps = prev?.repetitions ?? 0
  const prevInterval = prev?.interval ?? 1

  const easeFactor = Math.max(
    1.3,
    prevEF + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02))
  )

  let repetitions
  let interval
  if (grade < 3) {
    repetitions = 0
    interval = 1
  } else {
    repetitions = prevReps + 1
    if (repetitions === 1) interval = 1
    else if (repetitions === 2) interval = 6
    else interval = Math.round(prevInterval * easeFactor)
  }

  const today = todayISO()
  return {
    easeFactor,
    interval,
    repetitions,
    nextReview: addDays(today, interval),
    lastResult: grade,
    lastReviewed: today,
  }
}

// Califica una tarjeta y persiste su nuevo estado. Devuelve el registro y si
// se debe disparar la cascada hacia prerequisitos (grade === AGAIN).
export function rateCard(cardId, grade) {
  const prev = getRecord(cardId)
  const next = computeNext(prev, grade)
  saveRecord(cardId, next)
  return { record: next, triggersCascade: grade === GRADES.AGAIN }
}

export function getDirectPrerequisites(card, cardsById) {
  return (card.prerequisito || [])
    .map((id) => cardsById[id])
    .filter(Boolean)
}
