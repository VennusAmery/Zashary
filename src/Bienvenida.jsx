import { useEffect, useRef } from 'react'

export default function Bienvenida() {
  const modal = useRef(null)

  useEffect(() => {
    if (!modal.current.open) modal.current.showModal()
  }, [])

  return (
    <dialog ref={modal} className="bienvenida" aria-labelledby="bienvenida-titulo">
      <h2 id="bienvenida-titulo">¡Mucho Gusto!</h2>
      <p>Este es mi portafolio, me llamo <b>Zashary Girón</b>, soy un Community Manager y Mercadólogo</p>
      <p>Aquí verás mi perfil, y mi propuesta de trabajo, tales como piezas de contenido y cómo gestiono una comunidad.</p>
      <p className="bienvenida-nota">Toca 💡 abajo a la izquierda si necesitas ayuda.</p>
      <form method="dialog">
        <button className="btn">Empezar el recorrido</button>
      </form>
    </dialog>
  )
}