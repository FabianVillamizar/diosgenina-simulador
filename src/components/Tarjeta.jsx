import { useState } from 'react'
import { GRADES } from '../engine/srsEngine'

export default function Tarjeta({ card, isCascade, onGrade }) {
  const [selected, setSelected] = useState(null)
  const [hintShown, setHintShown] = useState(false)
  const [answerShown, setAnswerShown] = useState(false)
  const [secondaryShown, setSecondaryShown] = useState(false)

  const isChoice = card.tipo === 'opcion_multiple'
  const revealed = isChoice ? selected !== null : answerShown

  function optionClass(key) {
    if (selected === null) return 'opcion'
    if (key === card.respuesta_correcta) return 'opcion correcta'
    if (key === selected) return 'opcion incorrecta'
    return 'opcion deshabilitada'
  }

  return (
    <div className="tarjeta">
      {isCascade && <div className="badge-base">Repaso de base</div>}
      <div className="tarjeta-meta">
        {card.area} · nivel {card.nivel}
      </div>
      <p className="pregunta">{card.pregunta}</p>

      {isChoice ? (
        <div className="opciones">
          {Object.entries(card.opciones).map(([key, texto]) => (
            <button
              key={key}
              className={optionClass(key)}
              disabled={selected !== null}
              onClick={() => setSelected(key)}
            >
              <strong>{key}.</strong> {texto}
            </button>
          ))}
          {selected && (
            <div className="explicacion">
              <p className="veredicto">
                {selected === card.respuesta_correcta
                  ? 'Correcto'
                  : `Incorrecto — la respuesta correcta es ${card.respuesta_correcta}`}
              </p>
              <p>{card.explicacion}</p>
            </div>
          )}
        </div>
      ) : (
        <div className="abierta">
          {!answerShown && (
            <div className="ayudas">
              {!hintShown && (
                <button className="btn-secundario" onClick={() => setHintShown(true)}>
                  Mostrar pista
                </button>
              )}
              {hintShown && <p className="hint">{card.hint}</p>}
              <button className="btn-secundario" onClick={() => setAnswerShown(true)}>
                {card.tipo === 'calculo' ? 'Ver solución detallada' : 'Ver respuesta modelo'}
              </button>
            </div>
          )}
          {answerShown && (
            <div className="respuesta">
              <p>{card.tipo === 'calculo' ? card.solucion_detallada : card.respuesta_modelo}</p>
            </div>
          )}
        </div>
      )}

      {revealed && (
        <>
          <button
            className="secondary-toggle"
            onClick={() => setSecondaryShown((s) => !s)}
          >
            {secondaryShown ? 'Ocultar' : 'Ver'} conexión con el protocolo y dato extra
          </button>
          {secondaryShown && (
            <div className="secondary">
              <p>
                <strong>Conexión con el protocolo:</strong> {card.conexion_protocolo}
              </p>
              <p>
                <strong>Dato extra:</strong> {card.dato_extra}
              </p>
            </div>
          )}
          <div className="grade-buttons">
            <button className="grade again" onClick={() => onGrade(GRADES.AGAIN)}>
              Otra vez
            </button>
            <button className="grade hard" onClick={() => onGrade(GRADES.HARD)}>
              Difícil
            </button>
            <button className="grade easy" onClick={() => onGrade(GRADES.EASY)}>
              Fácil
            </button>
          </div>
        </>
      )}
    </div>
  )
}
