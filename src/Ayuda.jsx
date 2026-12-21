import { useState } from 'react'

export default function Ayuda() {
  const [abierta, setAbierta] = useState(false)
  return (
    <div className="ayuda">
      {abierta && (
        <div className="ayuda-panel" id="ayuda-panel">
          <strong>Cómo recorrer el portafolio</strong>
          <ul>
            <li>Usa el menú de arriba o desliza hacia abajo.</li>
            <li>En el índice, toca un título para ir a esa sección.</li>
            <li>En la propuesta, toca los ejes para ver cada uno.</li>
            <li>En el reel, elige la vista y las horas y reproduce el guion.</li>
            <li>En el carrusel, escribe un pueblo y avanza con las flechas.</li>
            <li>En comunidad, toca una duda, queja o elogio.</li>
          </ul>
        </div>
      )}
      <button className="ayuda-boton" title="¿Cómo usar?" aria-label="¿Cómo usar?" aria-expanded={abierta} aria-controls="ayuda-panel" onClick={() => setAbierta(!abierta)}>
        {abierta ? '✖️' : '💡'}
      </button>
    </div>
  )
}