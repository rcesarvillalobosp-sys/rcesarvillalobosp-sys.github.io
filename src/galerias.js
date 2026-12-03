// «Cómo funciona por dentro»: capturas reales de cada aplicación con su explicación.
const I = n => `/img/int/${n}.webp`;

export const GALERIAS = {
  'rf-workbench': [
    { img: '/img/rf-workbench.webp', t: 'Carta de Smith interactiva', d: 'Cada punto es una impedancia normalizada. Al moverlo se ven en vivo el coeficiente de reflexión, el VSWR y la pérdida de retorno; los círculos de resistencia y reactancia permiten leer la carga de una antena directamente.' },
    { img: I('rfwb-matching'), t: 'Diseño de redes de adaptación', d: 'Calcula las cuatro soluciones posibles de una red L (serie/paralelo) para adaptar una carga a 50 Ω, con los valores de bobinas y condensadores y su comportamiento en frecuencia.' },
    { img: I('rfwb-lineas'), t: 'Líneas de transmisión', d: 'Modela coaxiales y microstrip: impedancia vista a lo largo de la línea, onda estacionaria, pérdidas y longitud eléctrica, útil para dimensionar jumpers y feeders.' },
    { img: I('rfwb-circuito'), t: 'Constructor de circuitos', d: 'Se agregan elementos uno a uno y la carta de Smith muestra cómo cada componente desplaza la impedancia hasta el punto de adaptación.' },
    { img: I('rfwb-antena'), t: 'Análisis de antenas', d: 'Barrido de S11, VSWR e impedancia de entrada en función de la frecuencia para ubicar la resonancia y el ancho de banda útil de una antena.' },
    { img: I('rfwb-impedancia'), t: 'Analizador de impedancias', d: 'Para circuitos RLC muestra impedancia, admitancia, potencia, resonancia y factor de calidad, con el desarrollo paso a paso de cada cálculo.' },
  ],
  'radio-mobile': [
    { img: I('rm-enlace'), t: 'Perfil del radioenlace y zona de Fresnel', d: 'Salto Arequipa → R1 de una red de emergencia en 146 MHz: perfil del terreno con curvatura terrestre, línea de vista y primera zona de Fresnel. A la izquierda, distancia, azimut, ángulos de elevación, despeje y pérdidas calculadas con ITM.' },
    { img: I('rm-cobertura'), t: 'Mapa de cobertura', d: 'Cobertura de la estación de Arequipa en un radio de 40 km sobre terreno real: los colores indican el margen sobre el umbral del receptor (verde > 20 dB, amarillo 3–10 dB). El área cubierta se calcula automáticamente.' },
    { img: I('rm-disponibilidad'), t: 'Disponibilidad del enlace', d: 'Disponibilidad anual según UIT-R P.530 (multitrayecto), P.838 (lluvia) y P.676 (gases), con la configuración del radio, la modulación y el objetivo de disponibilidad.' },
    { img: '/img/radio-mobile.webp', t: 'Tipos de proyecto y guía', d: 'Cada proyecto (radio VHF/UHF, radioenlaces, celular, minería) muestra solo las secciones necesarias y una guía de pasos que se marca sola al completar cada cálculo.' },
  ],
  'rf-drive': [
    { img: '/img/rf-drive.webp', t: 'Zonas problemáticas detectadas', d: 'Las muestras con RSRP, RSRQ o SINR en nivel débil o crítico se agrupan por cercanía geográfica. Cada zona recibe un diagnóstico (hueco de cobertura, cobertura débil, interferencia) y una acción de optimización sugerida.' },
    { img: I('drive-sinr'), t: 'Calidad de señal (SINR)', d: 'Mapa del recorrido coloreado por SINR: permite ver dónde la interferencia de celdas vecinas degrada la calidad aunque la cobertura sea aceptable.' },
    { img: I('drive-handover'), t: 'Celda servidora y handovers', d: 'Secuencia de PCI a lo largo del recorrido y eventos de handover clasificados: ping-pong, tardío y posibles handovers perdidos, para revisar vecindades e histéresis.' },
    { img: I('drive-kpis'), t: 'Distribución de KPIs', d: 'Histogramas de RSRP, RSRQ y SINR con los umbrales de clasificación (líneas punteadas), configurables según los criterios del operador.' },
  ],
  'ncc': [
    { img: '/img/ncc.webp', t: 'Panel de la red', d: 'Routers y switches en línea, dispositivos conectados, tráfico de bajada y subida, puertos activos y alertas abiertas, actualizado en tiempo real.' },
    { img: I('ncc-equipos'), t: 'Equipos registrados', d: 'Cada equipo indica fabricante, protocolo de conexión (API, SSH, SNMP), estado, uptime y modo de operación (solo lectura o cambios permitidos).' },
    { img: I('ncc-hosts'), t: 'Dispositivos conectados', d: 'Inventario construido a partir de DHCP, ARP, tabla MAC y clientes Wi-Fi: IP, MAC, puerto o interfaz, tipo de conexión y fuente del dato.' },
    { img: I('ncc-trafico'), t: 'Tráfico por interfaz', d: 'Tasa de bajada y subida calculada por diferencia de contadores, capacidad del enlace, ancho de banda disponible e historial.' },
    { img: I('ncc-comandos'), t: 'Command Center', d: 'Biblioteca de operaciones por fabricante con el comando exacto, explicación, riesgos y reversión. Antes de ejecutar un cambio se respalda la configuración.' },
    { img: I('ncc-auditoria'), t: 'Auditoría de seguridad', d: 'Revisión de la configuración real: servicios inseguros (Telnet, FTP), SNMP con comunidad por defecto, Wi-Fi débil, con evidencia, gravedad y corrección sugerida.' },
  ],
  'enlace': [
    { img: I('enlace-checklist'), t: 'Checklist de empalme de fibra', d: 'El técnico registra la pérdida de cada hilo (código de colores de fibra) y la aplicación la valida contra el rango aceptado: 0,04 dB «en rango». Cada ítem admite foto y nota.' },
    { img: '/img/enlace.webp', t: 'Panel del supervisor', d: 'Checklists pendientes y vencidos, stock bajo y certificaciones por vencer (trabajo y rescate en altura) por zona de operación.' },
    { img: I('enlace-inventario'), t: 'Inventario por zona', d: 'Antenas, cable coaxial, fibra G.652D, conectores, baterías y EPP con stock mínimo, movimientos y transferencias entre almacenes.' },
    { img: I('enlace-personal'), t: 'Personal y certificaciones', d: 'Técnicos de instalación y de planta externa con sus certificaciones; las vencidas o por vencer se resaltan para no asignar trabajo en altura sin habilitación.' },
  ],
  'wifi-presence': [
    { img: '/img/wifi-presence.webp', t: 'El detector en acción (simulación)', d: 'El algoritmo real del firmware sobre un modelo de canal sintético: arriba, la amplitud de las 51 subportadoras; abajo, las puntuaciones de movimiento y de presencia con sus umbrales calibrados. Al caminar, el perfil ondula y se detecta movimiento; con la persona quieta, el perfil queda desplazado y se mantiene la presencia. Es una simulación, no medidas de campo.' },
  ],
  'proteo': [
    { img: I('lab-tres'), t: 'Sobre tres ruedas', d: 'Con la mano izquierda levantada sigue rodando sobre las otras tres. Antes recoloca los pies con un paso cada uno, para que el centro de masa quede dentro del triángulo: 3,4 cm de margen, 2 N en la rueda libre (ruido de la célula de carga).' },
    { img: I('lab-trote'), t: 'Trote a cuatro patas', d: 'Las patas van por parejas en diagonal. El panel muestra la pareja en el aire, el medio ciclo (0,3 s, más corto al correr) y la pendiente que estima con las patas apoyadas.' },
    { img: I('lab-colina'), t: 'Cuatro ruedas con suspensión activa', d: 'Cada esquina se alarga o acorta con la cinemática inversa de su brazo o pierna para nivelar el cuerpo y repartir la carga, medida por las células de carga de las ruedas.' },
    { img: I('lab-dos'), t: 'Equilibrio sobre dos ruedas', d: 'Péndulo invertido con control LQR: inclinación por IMU y encoders, ganancias de la ecuación de Riccati con las masas del modelo, par de rueda limitado por la curva del motor.' },
    { img: I('lab-proteo0'), t: 'En el banco', d: 'De pie sobre las zapatas: cada junta va a su ángulo con su lazo de impedancia y su par limitado. Panel de energía (batería 6S), temperatura de motores y recorrido de cada articulación.' },
    { img: I('lab-sala3d'), t: 'Presencia por Wi-Fi con 8 ESP32', d: 'En el mismo laboratorio: a la izquierda lo que pasa en la sala, a la derecha solo lo que dicen los datos del CSI y el RSSI, con cada respuesta junto al número que la justifica.' },
    { img: I('lab-banco'), t: 'El banco de electrónica', d: 'ESP32, protoboard, fuente de laboratorio y motor DC por PWM con MOSFET. Las tensiones de cada nodo salen de un solucionador nodal propio y el firmware real corre acoplado al circuito.' },
    { img: I('lab-arana'), t: 'El primer robot: hexápodo', d: 'Precursor de Proteo: 18 servos con par real, IA entrenada y firmware C++ del ESP32 en cosimulación con la física. Se cambió de diseño porque en suelo blando se hundía.' },
  ],
  'security-vision': [
    { video: '/video/security-vision-prueba.mp4', img: '/video/security-vision-prueba.webp', t: 'Prueba en vivo con mi cámara', d: 'Prueba propia realizada después de las validaciones: el sistema me detecta en tiempo real con casco, guantes y lentes de seguridad. Al quitarme el casco y los guantes, el motor de reglas confirma los incumplimientos («sin casco», «sin guantes») y los registra como incidentes en el panel.' },
    { img: I('sv-epp'), t: 'Detección de EPP', d: 'El modelo detecta a cada persona y su equipo de protección: casco, chaleco y botas, con un recuadro por elemento.' },
    { img: I('sv-tracking'), t: 'Seguimiento y reglas', d: 'Cada trabajador recibe un identificador que se mantiene entre fotogramas; el motor de reglas solo confirma un incumplimiento si persiste en el tiempo.' },
    { img: I('sv-incidente'), t: 'Incidente con evidencia', d: 'Cuando se confirma una falta (por ejemplo, sin guantes), se guarda la imagen anotada como evidencia firmada para revisión humana.' },
    { img: I('sv-personas'), t: 'Escenas con varias personas', d: 'Detección simultánea de varios trabajadores en una obra, vista desde una cámara IP elevada.' },
  ],
  'cybercommand': [
    { img: I('cyber-objetivo'), t: 'Objetivo cargado', d: 'Con una IP, dominio y puertos de un laboratorio, la herramienta arma los comandos de cada etapa ya escapados y listos para copiar.' },
    { img: '/img/cybercommand.webp', t: 'Etapas del reconocimiento', d: 'Preparación, descubrimiento, puertos y servicios, web y DNS, en orden. Indica qué herramientas faltan en el equipo.' },
  ],
  'mathcore': [
    { img: '/img/mathcore.webp', t: 'Matemática para ingeniería', d: 'Operaciones de circuitos, señales y electromagnetismo resueltas con pasos y verificadas por un camino independiente.' },
  ],
  'folio': [
    { img: '/img/folio.webp', t: 'Editor y vista previa', d: 'Árbol de archivos, editor con resaltado LaTeX, esquema del documento y PDF compilado al lado.' },
    { img: I('folio-proyectos'), t: 'Proyectos', d: 'Proyectos creados desde plantillas (artículo con BibTeX, biblatex, tesis, beamer) guardados como carpetas normales.' },
  ],
  'kimi': [
    { img: '/img/kimi.webp', t: 'Página del producto', d: 'Facturación electrónica, caja e inventario para negocios peruanos.' },
    { img: I('kimi-2'), t: 'Comprobantes aceptados por SUNAT', d: 'Listado de boletas y facturas con su estado de aceptación.' },
  ],
  'presupuesto': [
    { img: '/img/presupuesto.webp', t: 'Resumen nacional', d: 'Presupuesto modificado, devengado y avance de ejecución.' },
    { img: I('presupuesto-2'), t: 'Ranking y funciones', d: 'Regiones que más gastan y composición del gasto por función.' },
  ],
};
