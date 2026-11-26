import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { CATEGORIAS, COMPETENCIAS, EXPERIENCIA, PROYECTOS } from './datos.js';

const LINKEDIN = 'https://www.linkedin.com/in/ricardo-cesar-villalobos-perez-58248a343';
const GITHUB = 'https://github.com/rcesarvillalobosp-sys';
const suave = { duration: 0.7, ease: [0.22, 1, 0.36, 1] };

const Aparecer = ({ children, retraso = 0, y = 28, className, as = 'div' }) => {
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ ...suave, delay: retraso }}>{children}</M>
  );
};

function Navegacion() {
  const { scrollYProgress, scrollY } = useScroll();
  const ancho = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [compacta, setCompacta] = useState(false);
  useEffect(() => scrollY.on('change', v => setCompacta(v > 40)), [scrollY]);
  return (
    <header className={`nav ${compacta ? 'nav--compacta' : ''}`}>
      <motion.div className="nav__progreso" style={{ scaleX: ancho }} />
      <a href="#inicio" className="nav__marca"><span className="nav__punto" />Ricardo Villalobos</a>
      <nav>
        {[['#proyectos', 'Proyectos'], ['#experiencia', 'Experiencia'], ['#competencias', 'Competencias'], ['#contacto', 'Contacto']].map(([h, t]) =>
          <a key={h} href={h}>{t}</a>)}
      </nav>
    </header>
  );
}

const PALABRAS = ['redes 4G LTE y 5G NR', 'torres de telecomunicaciones', 'fibra óptica', 'radio Motorola', 'ingeniería RF'];
function Rotativo() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI(v => (v + 1) % PALABRAS.length), 2600); return () => clearInterval(t); }, []);
  return (
    <span className="rotativo">
      <AnimatePresence mode="popLayout">
        <motion.span key={i} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>{PALABRAS[i]}</motion.span>
      </AnimatePresence>
    </span>
  );
}

function Foto() {
  const x = useMotionValue(0), y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-1, 1], [6, -6]), { stiffness: 120, damping: 15 });
  const ry = useSpring(useTransform(x, [-1, 1], [-6, 6]), { stiffness: 120, damping: 15 });
  const mover = e => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width * 2 - 1); y.set((e.clientY - r.top) / r.height * 2 - 1); };
  return (
    <motion.div className="foto" onMouseMove={mover} onMouseLeave={() => { x.set(0); y.set(0); }}
      initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...suave, delay: 0.25 }}>
      {[0, 1, 2].map(k => <span key={k} className="foto__onda" style={{ animationDelay: `${k * 1.3}s` }} />)}
      <motion.div className="foto__marco" style={{ rotateX: rx, rotateY: ry }}>
        <img src="/img/ricardo.webp" alt="Ricardo Villalobos Perez" width="520" height="520" />
      </motion.div>
      <motion.div className="foto__chip foto__chip--a" animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
        <b>4G / 5G</b><span>instalación y puesta en servicio</span></motion.div>
      <motion.div className="foto__chip foto__chip--b" animate={{ y: [0, 8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}>
        <b>Trabajo en altura</b><span>torres de telecomunicaciones</span></motion.div>
    </motion.div>
  );
}

function Contador({ n, sufijo = '' }) {
  const ref = useRef(null); const visto = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!visto) return; let raf; const t0 = performance.now();
    const paso = t => { const k = Math.min(1, (t - t0) / 1200); setV(Math.round(n * (1 - Math.pow(1 - k, 3)))); if (k < 1) raf = requestAnimationFrame(paso); };
    raf = requestAnimationFrame(paso); return () => cancelAnimationFrame(raf);
  }, [visto, n]);
  return <span ref={ref}>{v}{sufijo}</span>;
}

function Hero() {
  const { scrollY } = useScroll();
  const desplaz = useTransform(scrollY, [0, 600], [0, 80]);
  return (
    <section id="inicio" className="hero">
      <div className="hero__fondo" aria-hidden="true" />
      <motion.div className="hero__texto" style={{ y: desplaz }}>
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={suave}>
          Ingeniería de Telecomunicaciones · Arequipa, Perú</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ ...suave, delay: 0.08 }}>
          Ricardo <em>Villalobos</em> Perez</motion.h1>
        <motion.p className="hero__lema" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ ...suave, delay: 0.16 }}>
          Técnico en telecomunicaciones con experiencia en <Rotativo /><br />
          y desarrollo de herramientas de software para ingeniería RF y redes.</motion.p>
        <motion.div className="hero__acciones" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ ...suave, delay: 0.24 }}>
          <a className="btn btn--primario" href="#proyectos">Ver proyectos</a>
          <a className="btn" href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a>
        </motion.div>
        <div className="cifras">
          <div><b><Contador n={3} /></b><span>empresas del sector</span></div>
          <div><b><Contador n={7} /></b><span>proyectos públicos de telecom y redes</span></div>
          <div><b><Contador n={14} /></b><span>proyectos de ingeniería y software</span></div>
        </div>
      </motion.div>
      <Foto />
    </section>
  );
}

function Tarjeta({ p, onAbrir }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-1, 1], [3, -3]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(x, [-1, 1], [-3, 3]), { stiffness: 150, damping: 18 });
  const mover = e => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left) / r.width * 2 - 1); y.set((e.clientY - r.top) / r.height * 2 - 1); };
  return (
    <motion.article layout className={`tarjeta ${p.destacado ? 'tarjeta--destacada' : ''}`}
      initial={{ opacity: 0, y: 30, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}
      transition={{ ...suave, duration: 0.5 }} style={{ rotateX: rx, rotateY: ry }}
      onMouseMove={mover} onMouseLeave={() => { x.set(0); y.set(0); }} onClick={() => onAbrir(p)} tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onAbrir(p)}>
      <div className="tarjeta__imagen">
        {p.img ? <img src={p.img} alt={`Captura de ${p.t}`} loading="lazy" /> : <div className="portada"><span>{p.portada}</span></div>}
        <span className="tarjeta__ver">Ver detalle</span>
      </div>
      <div className="tarjeta__cuerpo">
        <div className="tarjeta__cat">{p.sub}</div>
        <h3>{p.t}</h3>
        <p>{p.d}</p>
        <div className="tags">{p.tags.slice(0, 4).map(t => <span key={t}>{t}</span>)}</div>
        {!p.links.codigo && <div className="privado">Código privado · disponible a solicitud</div>}
      </div>
    </motion.article>
  );
}

function Modal({ p, onCerrar }) {
  useEffect(() => {
    const k = e => e.key === 'Escape' && onCerrar(); addEventListener('keydown', k);
    document.body.style.overflow = 'hidden'; return () => { removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [onCerrar]);
  return (
    <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onCerrar}>
      <motion.div className="modal__caja" initial={{ y: 40, opacity: 0, scale: 0.97 }} animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 30, opacity: 0 }} transition={suave} onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={p.t}>
        <button className="modal__cerrar" onClick={onCerrar} aria-label="Cerrar">×</button>
        {p.img ? <img src={p.img} alt={`Captura de ${p.t}`} /> : <div className="portada portada--grande"><span>{p.portada}</span></div>}
        <div className="modal__texto">
          <div className="tarjeta__cat">{p.sub}</div>
          <h3>{p.t}</h3>
          <p>{p.d}</p>
          <h4>Para qué sirve</h4>
          <p>{p.sirve}</p>
          <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
          <div className="modal__links">
            {p.links.demo && <a className="btn btn--primario" href={p.links.demo} target="_blank" rel="noopener">{p.links.demoTxt || 'Abrir demo'}</a>}
            {p.links.pdf && <a className="btn" href={p.links.pdf} target="_blank" rel="noopener">Documento PDF</a>}
            {p.links.codigo && <a className="btn" href={p.links.codigo} target="_blank" rel="noopener">Código fuente</a>}
            {!p.links.codigo && <span className="privado">Repositorio privado · disponible a solicitud</span>}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Proyectos() {
  const [cat, setCat] = useState('todos');
  const [abierto, setAbierto] = useState(null);
  const lista = useMemo(() => PROYECTOS.filter(p => cat === 'todos' || p.cat.includes(cat)), [cat]);
  return (
    <section id="proyectos" className="seccion">
      <Aparecer className="cabecera">
        <p className="eyebrow">Portafolio</p>
        <h2>Proyectos de telecomunicaciones e ingeniería</h2>
        <p className="cabecera__nota">Cada repositorio incluye un documento de presentación en PDF. Seleccione un proyecto para ver su propósito y enlaces.</p>
      </Aparecer>
      <Aparecer className="filtros" retraso={0.1}>
        {CATEGORIAS.map(([k, t]) => (
          <button key={k} className={cat === k ? 'activo' : ''} onClick={() => setCat(k)}>
            {cat === k && <motion.span layoutId="filtro" className="filtros__fondo" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
            <span className="filtros__txt">{t}</span>
          </button>
        ))}
      </Aparecer>
      <motion.div layout className="rejilla">
        <AnimatePresence mode="popLayout">
          {lista.map(p => <Tarjeta key={p.id} p={p} onAbrir={setAbierto} />)}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>{abierto && <Modal p={abierto} onCerrar={() => setAbierto(null)} />}</AnimatePresence>
    </section>
  );
}

function Experiencia() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const alto = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  return (
    <section id="experiencia" className="seccion seccion--alterna">
      <Aparecer className="cabecera"><p className="eyebrow">Trayectoria</p><h2>Experiencia en campo</h2></Aparecer>
      <div className="linea" ref={ref}>
        <motion.div className="linea__progreso" style={{ scaleY: alto }} />
        {EXPERIENCIA.map((e, i) => (
          <Aparecer key={e.emp} className="linea__item" retraso={i * 0.08} y={20}>
            <div className="linea__anio">{e.anio}</div>
            <div className="linea__tarjeta">
              <h3>{e.puesto}</h3><div className="linea__emp">{e.emp}</div>
              <ul>{e.items.map(t => <li key={t}>{t}</li>)}</ul>
            </div>
          </Aparecer>
        ))}
      </div>
    </section>
  );
}

function Competencias() {
  const todas = COMPETENCIAS.flatMap(([, l]) => l);
  return (
    <section id="competencias" className="seccion">
      <Aparecer className="cabecera"><p className="eyebrow">Capacidades</p><h2>Competencias técnicas</h2></Aparecer>
      <div className="comp">
        {COMPETENCIAS.map(([g, l], i) => (
          <Aparecer key={g} className="comp__grupo" retraso={i * 0.06}>
            <h3>{g}</h3>
            <div className="tags">{l.map(t => <span key={t}>{t}</span>)}</div>
          </Aparecer>
        ))}
      </div>
      <div className="cinta" aria-hidden="true">
        <div className="cinta__pista">{[...todas, ...todas].map((t, i) => <span key={i}>{t}</span>)}</div>
      </div>
      <Aparecer className="formacion">
        <div><p className="eyebrow">Formación</p><h3>Ingeniería en Telecomunicaciones</h3><p>Universidad Nacional de San Agustín de Arequipa · 2020 – 2024</p></div>
        <div><p className="eyebrow">Cursos</p><p>Estándares de Seguridad — Reglas para Vivir · TECUSP</p><p>LPX · Motorola Solutions</p></div>
      </Aparecer>
    </section>
  );
}

function Contacto() {
  return (
    <section id="contacto" className="contacto">
      <Aparecer>
        <p className="eyebrow">Contacto</p>
        <h2>¿Trabajamos juntos?</h2>
        <p>Disponible para despliegue, mantenimiento y optimización de redes de telecomunicaciones.</p>
        <div className="hero__acciones hero__acciones--centro">
          <a className="btn btn--primario" href={LINKEDIN} target="_blank" rel="noopener">Escribir por LinkedIn</a>
          <a className="btn" href={GITHUB} target="_blank" rel="noopener">GitHub</a>
        </div>
      </Aparecer>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Navegacion />
      <main><Hero /><Proyectos /><Experiencia /><Competencias /><Contacto /></main>
      <footer className="pie">© 2026 Ricardo Villalobos Perez · Arequipa, Perú</footer>
    </>
  );
}
