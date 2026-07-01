const STREAK_KEY = 'streak:history'

function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

export function getHistory() {
  const raw = localStorage.getItem(STREAK_KEY)
  return raw ? JSON.parse(raw) : {}
}

export function markToday() {
  const history = getHistory()
  history[todayISO()] = true
  localStorage.setItem(STREAK_KEY, JSON.stringify(history))
  return history
}

function addDays(isoDate, days) {
  const d = new Date(`${isoDate}T00:00:00`)
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}

export function computeStreak(history = getHistory()) {
  const today = todayISO()
  let cursor = history[today] ? today : addDays(today, -1)
  let streak = 0
  while (history[cursor]) {
    streak += 1
    cursor = addDays(cursor, -1)
  }
  return streak
}

// Genera la cuadrícula de los últimos `weeks` (columnas = semanas, filas = días)
// para el calendario tipo GitHub, terminando hoy.
export function buildCalendarGrid(weeks = 12, history = getHistory()) {
  const today = todayISO()
  const totalDays = weeks * 7
  const start = addDays(today, -(totalDays - 1))

  const days = []
  for (let i = 0; i < totalDays; i += 1) {
    const date = addDays(start, i)
    days.push({ date, active: Boolean(history[date]) })
  }

  // Alinear para que la primera columna empiece en domingo.
  const startDow = new Date(`${start}T00:00:00`).getDay()
  const padded = Array.from({ length: startDow }, () => null).concat(days)

  const columns = []
  for (let i = 0; i < padded.length; i += 7) {
    columns.push(padded.slice(i, i + 7))
  }
  return columns
}
