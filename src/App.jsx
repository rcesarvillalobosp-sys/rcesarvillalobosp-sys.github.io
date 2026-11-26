import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useScroll, useSpring, useTransform } from 'framer-motion';
import { useProgress } from '@react-three/drei';
import { COMPETENCIAS, EXPERIENCIA, PROYECTOS } from './datos.js';

const Carrusel = lazy(() => import('./Escenas.jsx').then(m => ({ default: m.Carrusel })));
const Tunel = lazy(() => import('./Escenas.jsx').then(m => ({ default: m.Tunel })));

const LINKEDIN = 'https://www.linkedin.com/in/ricardo-cesar-villalobos-perez-58248a343';
const GITHUB = 'https://github.com/rcesarvillalobosp-sys';
const EASE = [0.76, 0, 0.24, 1];
const SUAVE = [0.22, 1, 0.36, 1];
const CON_IMAGEN = PROYECTOS.filter(p => p.img);
const pad = n => String(n).padStart(2, '0');

/* ---------- pantalla de carga ---------- */
function Cargador({ listo }) {
  const { progress } = useProgress();
  const [v, setV] = useState(0);
  useEffect(() => {
    const t0 = performance.now();
    const t = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / 2400);
      setV(Math.max(Math.min(progress, 100) * 0.3, 100 * (1 - Math.pow(1 - k, 2.2))));
    }, 30);
    return () => clearInterval(t);
  }, [progress]);
  useEffect(() => { if (v >= 99.5) listo(); }, [v, listo]);
  return (
    <motion.div className="cargador" exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 1.1, ease: EASE }}>
      <div className="cargador__marca mono">RVP — PORTAFOLIO</div>
      <div className="cargador__centro">
        <div className="mono">CARGANDO</div>
        <div className="cargador__barra"><span style={{ transform: `scaleX(${v / 100})` }} /></div>
        <div className="cargador__num">{Math.floor(v)}</div>
      </div>
      <div className="cargador__pie mono">TELECOMUNICACIONES · RF · REDES</div>
    </motion.div>
  );
}

/* ---------- interfaz fija ---------- */
function Reloj() {
  const [h, setH] = useState('');
  useEffect(() => {
    const f = () => setH(new Intl.DateTimeFormat('es-PE', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'America/Lima', hour12: false }).format(new Date()));
    f(); const t = setInterval(f, 1000); return () => clearInterval(t);
  }, []);
  return <span>AREQUIPA, PE — {h}</span>;
}
function Interfaz() {
  const { scrollYProgress } = useScroll();
  const barra = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <header className="ui mono">
      <a href="#inicio" className="ui__marca">RICARDO VILLALOBOS<span>/ TELECOMUNICACIONES</span></a>
      <nav>
        {[['#trabajos', 'TRABAJOS'], ['#galeria', 'GALERÍA'], ['#perfil', 'PERFIL'], ['#contacto', 'CONTACTO']].map(([h, t], i) =>
          <a key={h} href={h}><sup>{pad(i + 1)}</sup>{t}</a>)}
      </nav>
      <div className="ui__reloj"><Reloj /></div>
      <motion.div className="ui__barra" style={{ scaleX: barra }} />
    </header>
  );
}

/* ---------- texto que entra por líneas ---------- */
function Lineas({ texto, retraso = 0, className }) {
  const ref = useRef(null);
  const visto = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  return (
    <span className={className} ref={ref} style={{ display: 'block' }}>
      {texto.split('\n').map((l, i) => (
        <span key={i} className="linea-mask">
          <motion.span className="linea-in" initial={{ y: '110%' }} animate={visto ? { y: 0 } : { y: '110%' }}
            transition={{ duration: 1.1, ease: EASE, delay: retraso + i * 0.09 }}>{l}</motion.span>
        </span>
      ))}
    </span>
  );
}

function Hero({ listo }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yFoto = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const escala = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const [mx, setMx] = useState({ x: 0, y: 0 });
  return (
    <section id="inicio" className="hero" ref={ref} onMouseMove={e => setMx({ x: e.clientX / innerWidth - 0.5, y: e.clientY / innerHeight - 0.5 })}>
      <div className="hero__meta mono">
        <span>(01)</span><span>INGENIERÍA DE TELECOMUNICACIONES</span><span>4G · 5G · FIBRA · RF</span>
      </div>
      {listo && <>
        <h1 className="hero__titulo">
          <Lineas texto={'RICARDO\nVILLALOBOS'} />
        </h1>
        <motion.div className="hero__foto" initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.2 }} style={{ x: mx.x * -14, y: mx.y * -10 }}>
          <motion.img src="/img/ricardo-formal.webp" alt="Ricardo Villalobos Perez" style={{ y: yFoto, scale: escala }} />
          <span className="hero__foto-etq mono">R.V.P — 2026</span>
        </motion.div>
        <motion.p className="hero__texto" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: SUAVE, delay: 0.8 }}>
          Técnico en telecomunicaciones. Instalo y pongo en servicio <b>redes 4G LTE y 5G NR</b>, trabajo en <b>torres</b> y
          <b> fibra óptica</b>, integro <b>radios Motorola</b> y desarrollo herramientas de software para ingeniería RF.
        </motion.p>
        <motion.a href="#trabajos" className="hero__bajar mono" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
          DESLIZA PARA EXPLORAR <span>↓</span></motion.a>
      </>}
    </section>
  );
}

/* ---------- trabajos seleccionados: carrusel 3D curvo ---------- */
function Trabajos({ onAbrir }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const activoRef = useRef(0);
  const [activo, setActivo] = useState(0);
  useEffect(() => { const t = setInterval(() => setActivo(a => (a !== activoRef.current ? activoRef.current : a)), 80); return () => clearInterval(t); }, []);
  const p = CON_IMAGEN[Math.max(0, Math.min(CON_IMAGEN.length - 1, activo))];
  const irA = i => {
    const el = ref.current; const top = el.offsetTop, alto = el.offsetHeight - innerHeight;
    scrollTo({ top: top + (i / (CON_IMAGEN.length - 1)) * alto + 2, behavior: 'smooth' });
  };
  return (
    <section id="trabajos" className="trabajos" ref={ref} style={{ height: `${CON_IMAGEN.length * 55 + 100}vh` }}>
      <div className="trabajos__fijo">
        <div className="trabajos__cab mono"><span>(02)</span><span>TRABAJOS SELECCIONADOS</span><span>{pad(activo + 1)} / {pad(CON_IMAGEN.length)}</span></div>
        <ol className="trabajos__indice mono">
          {CON_IMAGEN.map((x, i) => (
            <li key={x.id} className={i === activo ? 'activo' : ''} onClick={() => irA(i)}>
              <span>{pad(i + 1)}</span>{x.t.toUpperCase()}
            </li>
          ))}
        </ol>
        <div className="trabajos__lienzo"><Suspense fallback={null}><Carrusel proyectos={CON_IMAGEN} progreso={scrollYProgress} activoRef={activoRef} onAbrir={onAbrir} /></Suspense></div>
        <div className="trabajos__info">
          <motion.div key={p.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: SUAVE }}>
            <div className="mono trabajos__sub">{p.sub.toUpperCase()}</div>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
            <button className="enlace mono" onClick={() => onAbrir(p)}>VER PROYECTO →</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- galería 3D tipo corredor ---------- */
function Galeria() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const actualRef = useRef(0); const [actual, setActual] = useState(0);
  useEffect(() => { const t = setInterval(() => setActual(actualRef.current), 120); return () => clearInterval(t); }, []);
  const p = CON_IMAGEN[actual];
  return (
    <section id="galeria" className="galeria" ref={ref}>
      <div className="galeria__fijo">
        <Suspense fallback={null}><Tunel proyectos={CON_IMAGEN} progreso={scrollYProgress} actualRef={actualRef} /></Suspense>
        <div className="galeria__ui mono">
          <span>(03) GALERÍA</span>
          <span className="galeria__titulo">{pad(actual + 1)} — {p.t.toUpperCase()}</span>
          <span>{p.tags.slice(0, 3).join(' · ').toUpperCase()}</span>
        </div>
        <div className="galeria__lema"><Lineas texto={'INGENIERÍA QUE\nSE INSTALA EN CAMPO'} /></div>
      </div>
    </section>
  );
}

/* ---------- perfil: experiencia y competencias ---------- */
function Perfil() {
  return (
    <section id="perfil" className="perfil">
      <div className="perfil__cab mono"><span>(04)</span><span>PERFIL</span><span>2024 — 2026</span></div>
      <h2 className="perfil__titulo"><Lineas texto={'TRES AÑOS EN CAMPO:\nRADIO, MÓVIL Y FIBRA.'} /></h2>
      <div className="exp">
        {EXPERIENCIA.map((e, i) => (
          <motion.article key={e.emp} className="exp__fila" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.9, ease: SUAVE, delay: i * 0.08 }}>
            <span className="exp__anio">{e.anio}</span>
            <div><h3>{e.puesto}</h3><div className="exp__emp mono">{e.emp}</div></div>
            <ul>{e.items.map(t => <li key={t}>{t}</li>)}</ul>
          </motion.article>
        ))}
      </div>
      <div className="comp">
        {COMPETENCIAS.map(([g, l], i) => (
          <motion.div key={g} className="comp__g" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.8 }}>
            <div className="mono">{pad(i + 1)} — {g.toUpperCase()}</div>
            <p>{l.join(' · ')}</p>
          </motion.div>
        ))}
      </div>
      <div className="formacion mono">
        <div><span>FORMACIÓN</span>INGENIERÍA EN TELECOMUNICACIONES — UNIVERSIDAD NACIONAL DE SAN AGUSTÍN DE AREQUIPA · 2020–2024</div>
        <div><span>CURSOS</span>ESTÁNDARES DE SEGURIDAD «REGLAS PARA VIVIR» — TECUSP · LPX — MOTOROLA SOLUTIONS</div>
      </div>
    </section>
  );
}

/* ---------- contacto a pantalla completa ---------- */
function Contacto() {
  const palabras = ['4G LTE', '5G NR', 'FIBRA ÓPTICA', 'TORRES', 'RADIO MOTOROLA', 'INGENIERÍA RF', 'REDES'];
  return (
    <section id="contacto" className="contacto">
      <div className="contacto__ruido" aria-hidden="true" />
      <div className="contacto__cab mono"><span>(05)</span><span>CONTACTO</span><span>DISPONIBLE · 2026</span></div>
      <h2 className="contacto__titulo"><Lineas texto={'HABLEMOS DE\nTU PRÓXIMO\nPROYECTO'} /></h2>
      <div className="contacto__links mono">
        <a href={LINKEDIN} target="_blank" rel="noopener">LINKEDIN ↗</a>
        <a href={GITHUB} target="_blank" rel="noopener">GITHUB ↗</a>
      </div>
      <div className="cinta" aria-hidden="true">
        <div className="cinta__pista">{[...palabras, ...palabras, ...palabras].map((t, i) => <span key={i}>{t} <i>✦</i></span>)}</div>
      </div>
      <footer className="pie mono"><span>© 2026 RICARDO VILLALOBOS PEREZ</span><span>AREQUIPA — PERÚ</span><a href="#inicio">VOLVER ARRIBA ↑</a></footer>
    </section>
  );
}

/* ---------- ficha de proyecto ---------- */
function Ficha({ p, onCerrar }) {
  useEffect(() => {
    const k = e => e.key === 'Escape' && onCerrar(); addEventListener('keydown', k);
    document.body.style.overflow = 'hidden'; return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [onCerrar]);
  return (
    <motion.div className="ficha" initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.9, ease: EASE }} role="dialog" aria-modal="true" aria-label={p.t}>
      <div className="ficha__barra mono"><span>{p.sub.toUpperCase()}</span><button onClick={onCerrar}>CERRAR ✕</button></div>
      <div className="ficha__cuerpo">
        <motion.div className="ficha__img" initial={{ scale: 1.08, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.2, ease: SUAVE, delay: 0.3 }}>
          {p.img ? <img src={p.img} alt={`Captura de ${p.t}`} /> : <div className="portada">{p.t}</div>}
        </motion.div>
        <motion.div className="ficha__texto" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: SUAVE, delay: 0.45 }}>
          <h2>{p.t}</h2>
          <p className="ficha__d">{p.d}</p>
          <div className="mono ficha__etq">PARA QUÉ SIRVE</div>
          <p>{p.sirve}</p>
          <div className="ficha__tags mono">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
          <div className="ficha__links mono">
            {p.links.demo && <a className="lleno" href={p.links.demo} target="_blank" rel="noopener">{(p.links.demoTxt || 'Abrir demo').toUpperCase()} ↗</a>}
            {p.links.pdf && <a href={p.links.pdf} target="_blank" rel="noopener">DOCUMENTO PDF ↗</a>}
            {p.links.codigo ? <a href={p.links.codigo} target="_blank" rel="noopener">CÓDIGO ↗</a> : <span>CÓDIGO PRIVADO · A SOLICITUD</span>}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ---------- índice completo ---------- */
function Indice({ onAbrir }) {
  return (
    <section className="indice">
      <div className="perfil__cab mono"><span>(—)</span><span>ÍNDICE DE PROYECTOS</span><span>{pad(PROYECTOS.length)} TRABAJOS</span></div>
      {PROYECTOS.map((p, i) => (
        <motion.button key={p.id} className="indice__fila" onClick={() => onAbrir(p)} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: (i % 6) * 0.04 }}>
          <span className="mono">{pad(i + 1)}</span><span className="indice__t">{p.t}</span>
          <span className="mono indice__s">{p.sub.toUpperCase()}</span><span className="mono">{p.links.codigo ? 'PÚBLICO' : 'PRIVADO'} →</span>
          {p.img && <img className="indice__prev" src={p.img} alt="" loading="lazy" />}
        </motion.button>
      ))}
    </section>
  );
}

export default function App() {
  const [listo, setListo] = useState(false);
  const [abierto, setAbierto] = useState(null);
  useEffect(() => { document.body.style.overflow = listo ? '' : 'hidden'; }, [listo]);
  return (
    <>
      <AnimatePresence>{!listo && <Cargador key="c" listo={() => setListo(true)} />}</AnimatePresence>
      <Interfaz />
      <main>
        <Hero listo={listo} />
        <Trabajos onAbrir={setAbierto} />
        <Galeria />
        <Perfil />
        <Indice onAbrir={setAbierto} />
        <Contacto />
      </main>
      <AnimatePresence>{abierto && <Ficha key={abierto.id} p={abierto} onCerrar={() => setAbierto(null)} />}</AnimatePresence>
    </>
  );
}
