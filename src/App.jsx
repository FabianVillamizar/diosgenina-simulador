import { useState } from 'react'
import PantallaHoy from './components/PantallaHoy'
import VistaProgreso from './components/VistaProgreso'
import SesionEstudio from './components/SesionEstudio'
import FiltroProyecto from './components/FiltroProyecto'

export default function App() {
  const [view, setView] = useState('hoy')
  const [projectFilter, setProjectFilter] = useState('')
  const [session, setSession] = useState(null)

  if (session) {
    return <SesionEstudio initialQueue={session} onFinish={() => setSession(null)} />
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Diosgenina</h1>
        <FiltroProyecto value={projectFilter} onChange={setProjectFilter} />
      </header>

      <nav className="tabs">
        <button
          className={view === 'hoy' ? 'tab activo' : 'tab'}
          onClick={() => setView('hoy')}
        >
          Hoy
        </button>
        <button
          className={view === 'progreso' ? 'tab activo' : 'tab'}
          onClick={() => setView('progreso')}
        >
          Progreso
        </button>
      </nav>

      <main>
        {view === 'hoy' && (
          <PantallaHoy projectFilter={projectFilter} onStart={setSession} />
        )}
        {view === 'progreso' && <VistaProgreso />}
      </main>
    </div>
  )
}
