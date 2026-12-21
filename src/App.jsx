import { useEffect, useState } from 'react'
import * as d from './data.js'
import Navbar from './Navbar.jsx'
import Ayuda from './Ayuda.jsx'
import Bienvenida from './Bienvenida.jsx'

const img = n => `${import.meta.env.BASE_URL}img/${n}.webp`

function Tabs({ items, value, onChange }) {
  return <div className="tabs">{items.map((t, i) =>
    <button key={t} aria-pressed={value === i} onClick={() => onChange(i)}>{t}</button>)}</div>
}

function Reel() {
  const [t, setT] = useState(0), [on, setOn] = useState(false)
  const [vista, setVista] = useState('volcán'), [horas, setHoras] = useState(2)
  useEffect(() => {
    if (!on) return
    const id = setInterval(() => setT(x => Math.min(x + 0.1, 30)), 100)
    return () => clearInterval(id)
  }, [on])
  useEffect(() => { if (t >= 30) setOn(false) }, [t])
  const i = Math.max(0, d.reel.findIndex(([, fin]) => t < fin))
  const paso = t >= 30 ? 3 : i
  const gancho = `“¿Un sendero con vista a ${vista} a ${horas} ${horas == 1 ? 'hora' : 'horas'} de la ciudad?”`
  return <div className="split">
    <div>
      <div className="controles">
        <div className="grupo" role="group" aria-label="Vista">
          <span>Vista a</span>
          {[['volcán', '🌋'], ['lago', '🌊']].map(([v, icono]) => (
            <button key={v} className="chip" aria-pressed={vista === v} onClick={() => setVista(v)}>
              {icono} {v}
            </button>
          ))}
        </div>
        <div className="grupo" role="group" aria-label="Horas">
          <span>Horas</span>
          <button className="chip" aria-label="Quitar una hora" onClick={() => setHoras(Math.max(1, horas - 1))}>−</button>
          <output>{horas}</output>
          <button className="chip" aria-label="Agregar una hora" onClick={() => setHoras(Math.min(12, horas + 1))}>+</button>
        </div>
      </div>
      {d.reel.map(([a, b, titulo, texto], n) =>
        <button key={titulo} className="step" aria-pressed={paso === n} onClick={() => { setOn(false); setT(a) }}>
          <b>{a} a {b} s</b><span><strong>{titulo}</strong>{texto || gancho}</span>
        </button>)}
    </div>
    <div className="phone">
      <small>{d.reel[paso][2]}</small>
      <p>{d.reel[paso][3] || gancho}</p>
      <progress max="30" value={t} />
      <button className="btn" onClick={() => { if (t >= 30) setT(0); setOn(!on) }}>{on ? 'Pausar' : 'Reproducir guion'}</button>
    </div>
  </div>
}

function Carrusel() {
  const [n, setN] = useState(0), [pueblo, setPueblo] = useState(''), [voto, setVoto] = useState('')
  const total = d.carrusel.length
  const mover = k => setN((n + k + total) % total)
  const opciones = ['Volcán', 'Pueblo']

  return <div className="split">
    <div>
      <label className="buscador">
        <span aria-hidden="true">📍</span>
        <input aria-label="Nombre del pueblo" value={pueblo} placeholder="Escribe el nombre de un pueblo" onChange={e => setPueblo(e.target.value)} />
      </label>

      <div className={`slide c${n % 3}`}>
        <span>Guía express de {pueblo || '[nombre del pueblo]'}</span>
        <strong aria-live="polite">{d.carrusel[n]}</strong>
        <div className="slide-controles">
          <button aria-label="Anterior" onClick={() => mover(-1)}>‹</button>
          <div className="puntos">
            {d.carrusel.map((t, i) =>
              <button key={t} className="punto" aria-label={`Ir a: ${t}`} aria-current={i === n} onClick={() => setN(i)} />)}
          </div>
          <button aria-label="Siguiente" onClick={() => mover(1)}>›</button>
        </div>
      </div>
    </div>

    <div className="card dark">
      <h3>Historias interactivas</h3>
      <p>Encuesta: ¿volcán o pueblo?</p>
      <Tabs items={opciones} value={opciones.indexOf(voto)} onChange={i => setVoto(opciones[i])} />
      {voto && <p role="status">Elegiste {voto.toLowerCase()}. Así votaría la comunidad el próximo destino.</p>}
      <p>Caja de preguntas: ¿qué ruta hago después?</p>
      <p>“Elige tu ruta”: la comunidad vota el próximo destino.</p>
    </div>
  </div>
}

const hojas = [
  ['inicio', 'Portada', 'green'],
  ['indice', 'Elige tu ruta', 'cream'],
  ['perfil', 'Guatemala se descubre caminando', 'cream'],
  ['sobre', 'Sobre mí', 'cream'],
  ['experiencia', 'Experiencia Laboral', 'cream'],
  ['propuesta', 'Ruta Mágica GT', 'cream'],
  ['valor', 'Menos visitantes, más valor', 'dark'],
  ['camino', 'El Camino del Tiempo', 'dark'],
  ['piezas', 'Pieza 1: reel de ruta', 'cream'],
  ['carrusel', 'Pieza 2: carrusel de pueblo', 'sand'],
  ['comunidad', 'Respondiendo a la comunidad', 'cream'],
  ['herramientas', 'Análisis y herramientas', 'cream'],
  ['contacto', '¿Cuál sendero sigue?', 'green']
]

const num = i => String(i + 1).padStart(2, '0')

function Hoja({ id, titulo, children }) {
  const i = hojas.findIndex(h => h[0] === id)
  return <section id={id} className={`hoja ${hojas[i][2]}`} aria-label={hojas[i][1]}>
    <div className="cuerpo">{titulo !== false && <h2>{hojas[i][1]}</h2>}{children}</div>
    <p className="folio">{num(i)}</p>
  </section>
}

export default function App() {
  const [activa, setActiva] = useState('inicio'), [eje, setEje] = useState(0), [resp, setResp] = useState(0), [copiado, setCopiado] = useState('')
  useEffect(() => {
    const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActiva(e.target.id)), { rootMargin: '-50% 0px -50% 0px' })
    document.querySelectorAll('section[id]').forEach(s => o.observe(s))
    return () => o.disconnect()
  }, [])
  const copiar = () => navigator.clipboard?.writeText(d.contacto.correo).then(() => setCopiado('Correo copiado'), () => setCopiado('No se pudo copiar'))
  const claves = Object.keys(d.respuestas), [pregunta, respuesta] = d.respuestas[claves[resp]]
  const lista = (desde, hasta) => <ul>{hojas.slice(desde, hasta).map(([id, t], k) =>
    <li key={id}><a href={`#${id}`}><b>{num(desde + k)}</b>{t}</a></li>)}</ul>

  return <>
    <Navbar activa={activa} />
    <Bienvenida />
    <Ayuda />
    <nav aria-label="Hojas">{hojas.map(([id, t], i) =>
      <a key={id} href={`#${id}`} title={t} aria-label={t} aria-current={activa === id}><span>{num(i)}</span></a>)}</nav>
    <main>
      <Hoja id="inicio" titulo={false}>
        <div className="split">
          <div>
            <h1>Te llevo a la <em>Guatemala</em> que no sale en las postales…</h1>
            <hr />
            <p className="nombre">Zashary Girón</p>
            <p className="oro">Community Manager | Mercadólogo</p>
            <p>Hiking, pueblos mágicos y comunidad</p>
            <a className="btn" href="#indice">Elige tu ruta</a>
          </div>
          <img className="silueta" src={img('portada')} alt="Silueta de un caminante con un atardecer entre volcanes" />
        </div>
      </Hoja>

      <Hoja id="indice" titulo={false}>
        <div className="split">
          <div>
            <h2>Si tienes tiempo, este es mi <span className="subrayado amarillo">perfil</span></h2>
            <div className="indice oro-bg"><h3>Perfil profesional</h3>{lista(2, 5)}</div>
            <img className="caminante" src={img('caminante')} alt="" />
          </div>
          <div>
            <div className="indice verde-bg"><h3>Trabajo</h3>{lista(5, 13)}</div>
            <h2>Si no, esta es mi <span className="subrayado verde">propuesta</span></h2>          </div>
        </div>
      </Hoja>

      <Hoja id="perfil" titulo={false}>
        <div className="split ancho">
          <div><h1 className="promesa">Guatemala se descubre <em>caminando.</em></h1><hr /><p>Zashary Girón, Community Manager y Mercadólogo</p></div>
          <ul className="pilares"><li>Hiking</li><li>Pueblos mágicos</li><li>Comunidad</li></ul>
        </div>
      </Hoja>

      <Hoja id="sobre" titulo={false}>
        <div className="sobre-top">
          <div className="sobre-texto">
            <h2>Sobre mí</h2>
            <p>Soy mercadólogo y community manager en Guatemala. Gestiono comunidades en redes, analizo la actividad de la competencia y convierto ideas en contenido con voz de marca.</p>
            <p>Fuera de la oficina camino senderos, recorro pueblos mágicos, y quiero contar esas historias para que más personas se animen a conocer el país.</p>
          </div>
          <img className="foto-cuadrada" src={img('foto')} alt="Retrato de Zashary Girón" />
        </div>
        <div className="grid">
          {Object.entries(d.sobre).map(([k, v]) => (
            <div className="card" key={k}><h3>{k}</h3><p>{v}</p></div>
          ))}
        </div>
      </Hoja>

      <Hoja id="experiencia">
        <div className="grid exp">
          {d.experiencia.map(([a, f, t]) => (
            <div className="card" key={a}><h3>{a}</h3><b>{f}</b><p>{t}</p></div>
          ))}
        </div>
      </Hoja>

      <Hoja id="propuesta">
        <div className="split">
          <div className="caja">
            <h3>La idea</h3>
            <p><b>Objetivo:</b> inspirar a visitar senderos y pueblos de Guatemala.</p>
            <p><b>Público:</b> viajeros nacionales y extranjeros que buscan experiencias auténticas y de naturaleza.</p>
            <p><b>Tono:</b> cercano, inspirador y útil.</p>
          </div>
          <div>
            <div className="ejes">{d.ejes.map(([t], i) => <button key={t} aria-pressed={eje === i} onClick={() => setEje(i)}><b>{num(i)}</b>{t}</button>)}</div>
            <p className="nota" aria-live="polite">{d.ejes[eje][1]}</p>
          </div>
        </div>
        <p>Con destino inteligente: cada pieza cierra con un llamado a armar la ruta en el planificador inteligente de INGUAT; un reporte mensual mide qué experiencias guardan y comparten más; y uso la IA para ideas e investigación, revisando cada texto para mantener la voz de INGUAT.</p>
        <small>Fuente: Agencia Guatemalteca de Noticias, 26 y 27 de agosto de 2026.</small>
      </Hoja>

      <Hoja id="valor">
        <blockquote>“Prefiero que vengan menos y que gasten más”<cite>Harris Whitbeck, director de INGUAT. EFE, 26 de agosto de 2026</cite></blockquote>
        <div className="grid valores">{d.valor.map(([a, b]) => <div className="card" key={a}><h3>{a}</h3><p>{b}</p></div>)}</div>
        <small>Fuentes: EFE vía La Hora (26 ago 2026) y Prensa Libre (30 oct 2026).</small>
      </Hoja>

      <Hoja id="camino">
        <img className="sol" src={img('sol')} alt="" />
        <p className="intro">Una ruta de senderismo en Quiché que teje la espiritualidad maya, la historia colonial y la gastronomía.</p>
        <p><b>Guatemala, país del senderismo. Primeros 20 km en construcción.</b></p>
        <h3 className="oro">Mi propuesta</h3>
        <ol className="grid"><li>Guía para caminar un sendero</li><li>Diario de ruta con mis salidas</li><li>Calendario de rutas por nivel</li></ol>
        <small>Fuente: Prensa Libre, 30 de octubre de 2026.</small>
      </Hoja>

      <Hoja id="piezas"><Reel /></Hoja>
      <Hoja id="carrusel"><Carrusel /></Hoja>

      <Hoja id="comunidad">
        <div className="guia">
          <Tabs items={claves} value={resp} onChange={setResp} />
          <div className="chat" aria-live="polite">
            <div className="msg">
              <span className="avatar" role="img" aria-label="Persona de la comunidad">{['🧑🏽', '👩🏻', '👨🏼'][resp]}</span>
              <p>{pregunta}</p>
            </div>
            <div className="msg yo">
              <img className="avatar" src={img('foto')} alt="Zashary Girón" />
              <p>{respuesta}</p>
            </div>
          </div>
        </div>
      </Hoja>

      <Hoja id="herramientas">
        <div className="grid tres">{Object.entries(d.herramientas).map(([k, v]) => <div className="card lado" key={k}><h3>{k}</h3><p>{v}</p></div>)}</div>
        <p className="banda">{d.sobre.Certificaciones}</p>
      </Hoja>

      <Hoja id="contacto" titulo={false}>
        <div className="split">
          <div>
            <h1>¿Cuál sendero <em>sigue?</em></h1><hr />
            <p>Tel: <a href={`tel:+502${d.contacto.tel.replace('-', '')}`}>{d.contacto.tel}</a></p>
            <p><a href={`mailto:${d.contacto.correo}`}>{d.contacto.correo}</a></p>
            <button className="btn" onClick={copiar}>Copiar correo</button> <span role="status">{copiado}</span>
            <p>{d.contacto.redes.map(r => <a key={r.url} href={r.url}>{r.nombre} </a>)}</p>
            <p className="nombre oro">Gracias por mirar</p>
          </div>
          <img className="silueta" src={img('contacto')} alt="Zashary Girón con un atardecer entre volcanes" />
        </div>
      </Hoja>
    </main>
  </>
}