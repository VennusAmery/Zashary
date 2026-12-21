import { useEffect, useRef } from 'react'

export default function Bienvenida() {
  const modal = useRef(null)

  useEffect(() => {
    if (!modal.current.open) modal.current.showModal()
  }, [])

  return (
    <dialog ref={modal} className="bienvenida" aria-labelledby="bienvenida-titulo">
      <h2 id="bienvenida-titulo">¡Te damos la bienvenida!</h2>
      <p>Este es el portafolio de <b>Zashary Girón</b>, Community Manager y Mercadólogo, con su propuesta para <b>INGUAT</b>.</p>
      <p>Aquí verás su perfil, la <b>Ruta Mágica GT</b>, piezas de contenido y cómo gestiona una comunidad.</p>
      <p className="bienvenida-nota">Toca 💡 abajo a la izquierda si necesitas ayuda.</p>
      <form method="dialog">
        <button className="btn">Empezar el recorrido</button>
      </form>
    </dialog>
  )
}