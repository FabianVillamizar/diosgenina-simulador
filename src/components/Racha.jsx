import { buildCalendarGrid, computeStreak, getHistory } from '../engine/streak'

export default function Racha() {
  const history = getHistory()
  const streak = computeStreak(history)
  const columns = buildCalendarGrid(12, history)

  return (
    <section className="racha">
      <h3>
        Racha: {streak} día{streak === 1 ? '' : 's'}
      </h3>
      <div className="calendario">
        {columns.map((col, i) => (
          <div className="semana" key={i}>
            {col.map((day, j) => (
              <div
                key={j}
                className={`dia ${day ? (day.active ? 'activo' : 'vacio') : 'relleno'}`}
                title={day ? day.date : ''}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
