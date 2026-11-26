import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

/* Material de imagen: curvatura cilíndrica, onda por velocidad, desplazamiento RGB y paso de gris a color. */
const VERT = /* glsl */`
  uniform float uRadio; uniform float uVel; uniform float uTiempo;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    if (uRadio > 0.0) { float a = p.x / uRadio; p.z += (cos(a) - 1.0) * uRadio; p.x = sin(a) * uRadio; }
    p.z += sin(uv.y * 3.14159) * uVel * 0.9;
    p.y += sin(uv.x * 3.14159 + uTiempo) * uVel * 0.12;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }`;
const FRAG = /* glsl */`
  uniform sampler2D uTex; uniform float uVel; uniform float uColor; uniform float uAspecto; uniform float uAspTex;
  varying vec2 vUv;
  vec2 cubrir(vec2 uv) {
    vec2 s = uAspecto > uAspTex ? vec2(1.0, uAspTex / uAspecto) : vec2(uAspecto / uAspTex, 1.0);
    return (uv - 0.5) * s + 0.5;
  }
  void main() {
    vec2 uv = cubrir(vUv);
    float d = clamp(abs(uVel), 0.0, 1.0) * 0.012;
    vec3 c = vec3(texture2D(uTex, uv + vec2(d, 0.0)).r, texture2D(uTex, uv).g, texture2D(uTex, uv - vec2(d, 0.0)).b);
    float g = dot(c, vec3(0.299, 0.587, 0.114));
    c = mix(vec3(g) * 0.92 + 0.04, c, uColor);
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
  }`;

function Imagen({ tex, ancho, alto, radio = 0, color = 1, velRef, ...props }) {
  const mat = useRef();
  const uniforms = useMemo(() => ({
    uTex: { value: tex }, uRadio: { value: radio }, uVel: { value: 0 }, uTiempo: { value: 0 }, uColor: { value: typeof color === 'function' ? 0 : color },
    uAspecto: { value: ancho / alto }, uAspTex: { value: tex.image ? tex.image.width / tex.image.height : 1.6 },
  }), [tex, radio, ancho, alto]); // eslint-disable-line
  useFrame((st, dt) => {
    if (!mat.current) return;
    const u = mat.current.uniforms;
    u.uTiempo.value += dt;
    u.uVel.value += ((velRef?.current || 0) - u.uVel.value) * 0.12;
    const objetivo = typeof color === 'function' ? color() : color;
    u.uColor.value += (objetivo - u.uColor.value) * 0.08;
  });
  return (
    <mesh {...props}>
      <planeGeometry args={[ancho, alto, 48, 16]} />
      <shaderMaterial ref={mat} uniforms={uniforms} vertexShader={VERT} fragmentShader={FRAG} />
    </mesh>
  );
}

/* ---------- carrusel curvo de trabajos seleccionados ---------- */
function Anillo({ proyectos, progreso, activoRef, onAbrir }) {
  const texturas = useTexture(proyectos.map(p => p.img));
  texturas.forEach(t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; });
  const grupo = useRef(), vel = useRef(0), rot = useRef(0);
  const n = proyectos.length, paso = (Math.PI * 2) / n, R = (n * 6.4) / (Math.PI * 2);
  const { viewport } = useThree();
  const escala = Math.min(1, (viewport.width * (viewport.aspect < 1 ? 0.92 : 0.62)) / 5.6);
  useFrame(() => {
    const objetivo = -progreso.get() * (n - 1) * paso;
    const antes = rot.current;
    rot.current += (objetivo - rot.current) * 0.075;
    vel.current = THREE.MathUtils.clamp((rot.current - antes) * 18, -1, 1);
    grupo.current.rotation.y = rot.current;
    activoRef.current = Math.round(-rot.current / paso);
  });
  return (
    <group ref={grupo} position={[0, 0, -R]} scale={escala}>
      {proyectos.map((p, i) => {
        const a = i * paso;
        return (
          <Imagen key={p.id} tex={texturas[i]} ancho={5.6} alto={3.5} radio={R} velRef={vel}
            color={() => (activoRef.current === i ? 1 : 0)}
            position={[Math.sin(a) * R, 0, Math.cos(a) * R]} rotation={[0, a, 0]}
            onClick={e => { e.stopPropagation(); onAbrir(p); }}
            onPointerOver={() => (document.body.style.cursor = 'pointer')} onPointerOut={() => (document.body.style.cursor = '')} />
        );
      })}
    </group>
  );
}

export function Carrusel(props) {
  return (
    <Canvas className="lienzo" camera={{ position: [0, 0, 4.6], fov: 50 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
      <Anillo {...props} />
    </Canvas>
  );
}

/* ---------- túnel / galería 3D guiada por el scroll ---------- */
function Corredor({ proyectos, progreso, actualRef }) {
  const texturas = useTexture(proyectos.map(p => p.img));
  texturas.forEach(t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; });
  const vel = useRef(0), z = useRef(4);
  const sep = 5.5, largo = proyectos.length * sep;
  useFrame(({ camera, pointer }) => {
    const objetivo = 4 - progreso.get() * (largo + 6);
    const antes = z.current;
    z.current += (objetivo - z.current) * 0.08;
    vel.current = THREE.MathUtils.clamp((antes - z.current) * 1.6, -1, 1);
    camera.position.set(pointer.x * 0.35, pointer.y * 0.2, z.current);
    camera.lookAt(pointer.x * 0.6, 0, z.current - 6);
    actualRef.current = Math.min(proyectos.length - 1, Math.max(0, Math.round((4 - z.current - 9) / sep)));
  });
  return (
    <group>
      {proyectos.map((p, i) => {
        const lado = i % 2 ? 1 : -1;
        return (
          <Imagen key={p.id} tex={texturas[i]} ancho={4.4} alto={2.75} velRef={vel} color={1}
            position={[lado * 3.7, (i % 3 - 1) * 0.35, -i * sep - 6]} rotation={[0, -lado * 0.75, 0]} />
        );
      })}
      {Array.from({ length: 40 }, (_, k) => (
        <mesh key={k} position={[0, -1.9, -k * 2.2 + 3]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[9, 0.012]} /><meshBasicMaterial color="#b3122e" transparent opacity={0.25} />
        </mesh>
      ))}
    </group>
  );
}

export function Tunel(props) {
  return (
    <Canvas className="lienzo" camera={{ position: [0, 0, 4], fov: 62 }} dpr={[1, 1.6]} gl={{ antialias: true }}>
      <color attach="background" args={['#0d0d10']} />
      <fog attach="fog" args={['#0d0d10', 6, 26]} />
      <Corredor {...props} />
    </Canvas>
  );
}
