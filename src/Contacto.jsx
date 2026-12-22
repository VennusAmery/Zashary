import { useEffect, useRef, useState } from 'react'
import { contacto } from './data.js'

export default function Contacto() {
  const modal = useRef(null)
  const [tipo, setTipo] = useState('correo')
  const [aviso, setAviso] = useState('')

  useEffect(() => {
  if (!aviso) return
  const id = setTimeout(() => setAviso(''), 2000)
  return () => clearTimeout(id)
}, [aviso])

  const numero = '502' + contacto.tel.replace(/\D/g, '')
  const esCorreo = tipo === 'correo'
  const dato = esCorreo ? contacto.correo : contacto.tel

  const abrir = t => {
    setTipo(t)
    setAviso('')
    modal.current.showModal()
  }

  const copiar = () => navigator.clipboard?.writeText(dato).then(
    () => setAviso('✅ Copiado'),
    () => setAviso('No se pudo copiar')
  )

  return (
    <>
      <div className="contacto-botones">
        <button onClick={() => abrir('correo')}>✉️ {contacto.correo}</button>
        <button onClick={() => abrir('tel')}>📞 {contacto.tel}</button>
      </div>

      <dialog ref={modal} className="modal-contacto" aria-labelledby="modal-titulo">
        <button className="cerrar" aria-label="Cerrar" onClick={() => modal.current.close()}>✕</button>
        <span className="modal-icono" aria-hidden="true">{esCorreo ? '✉️' : '📞'}</span>
        <h3 id="modal-titulo">{esCorreo ? 'Escríbeme' : 'Hablemos'}</h3>
        <p className="dato">{dato}</p>

        <div className="opciones">
          {esCorreo ? (
            <>
              <a href={`https://mail.google.com/mail/?view=cm&to=${contacto.correo}`} target="_blank" rel="noreferrer">Abrir Gmail</a>
              <a href={`mailto:${contacto.correo}`}>Otra app de correo</a>
            </>
          ) : (
            <>
              <a href={`https://wa.me/${numero}`} target="_blank" rel="noreferrer">WhatsApp</a>
              <a href={`tel:+${numero}`}>Llamar</a>
            </>
          )}
          <button onClick={copiar}>Copiar</button>
        </div>
        <div className="toast-zona" role="status">
            {aviso && <div className="toast">{aviso}</div>}
        </div>
      </dialog>
    </>
  )
}