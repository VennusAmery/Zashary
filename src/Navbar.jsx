import * as d from './data.js'

// A qué enlace del menú pertenece cada sección
const grupo = {
  perfil: 'perfil', sobre: 'perfil', experiencia: 'perfil',
  propuesta: 'propuesta', valor: 'propuesta', camino: 'propuesta',
  piezas: 'piezas', carrusel: 'piezas',
  comunidad: 'comunidad', herramientas: 'comunidad',
  contacto: 'contacto'
}

export default function Navbar({ activa }) {
  return (
    <header className="barra">
      <a href="#inicio" className="barra-marca">Zashary Girón</a>
      <div className="barra-enlaces">
        {d.nav.map(([id, texto]) => (
          <a key={id} href={`#${id}`} aria-current={grupo[activa] === id ? 'true' : undefined}>
            {texto}
          </a>
        ))}
      </div>
    </header>
  )
}