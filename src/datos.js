const GH = 'https://github.com/rcesarvillalobosp-sys/';
const pdf = (repo, ruta) => `${GH}${repo}/blob/main/${ruta}`;

export const CATEGORIAS = [
  ['todos', 'Todos'],
  ['rf', 'RF y propagación'],
  ['movil', 'Redes móviles'],
  ['redes', 'Redes de datos'],
  ['campo', 'Operación de campo'],
  ['ing', 'Ingeniería y software'],
];

export const PROYECTOS = [
  // Orden elegido por Ricardo: Security Vision, Proteo, RF Workbench, Radio Mobile, Enlace de Campo y luego los demás.
  {
    id: 'security-vision', que: 'Videovigilancia con IA', t: 'Security Vision', sub: 'Video sobre IP con inteligencia artificial', cat: ['redes', 'ing'], img: '/img/security-vision-portada.webp',
    d: 'Cámaras RTSP/IP y WebRTC para supervisar el uso de EPP: detección, tracking, reglas temporales e incidentes con evidencia firmada.',
    sirve: 'Prevenir accidentes en minería y construcción usando las cámaras IP existentes, sin reconocimiento facial.',
    tags: ['RTSP', 'WebRTC', 'Visión', 'ONNX', 'PostgreSQL'],
    links: { codigo: GH + 'SECURITY_VISION', pdf: pdf('SECURITY_VISION', 'docs/presentacion/Security-Vision-Presentacion.pdf') },
  },
  {
    id: 'proteo', que: 'Robot de ruedas y patas', t: 'Proteo · ESP32 Virtual Lab', sub: 'Robot transformable de ruedas y patas con física real', cat: ['ing'], img: '/img/proteo.webp',
    d: 'Laboratorio de electrónica con ESP32 en el navegador (simulación eléctrica propia, firmware MicroPython y Arduino real, red Wi-Fi/MQTT) y, dentro de él, Proteo: un robot que se equilibra sobre dos ruedas, rueda sobre cuatro o sobre tres con una pata levantada, gatea, trota y se levanta solo. Física Rapier a 480 pasos por segundo; el control solo usa encoders, IMU y células de carga.',
    sirve: 'Diseñar y probar control de robots y firmware de ESP32 sin hardware: cada modo tiene pruebas automáticas y lo que no funciona está documentado.',
    resultados: {
      nota: 'Medidos en simulación, con 319 pruebas automáticas (pasan 317, 2 omitidas). Falta probarlo en un robot físico.',
      filas: [
        ['Trote a cuatro patas', '0,84 m/s; cruza cuestas de 20°'],
        ['Sobre tres ruedas, una mano levantada', '0,8 m/s girando; margen 3,4 cm'],
        ['Sobre tres ruedas, un pie levantado', '1 m/s girando'],
        ['Gateo', 'escalones de hasta 6 cm sin golpes'],
        ['IA que elige el modo', '30 de 30 terrenos cruzados'],
      ],
      limite: 'Andar a tres patas todavía no: con dos apoyos durante el paso el robot cae. Los saltos son solo verticales y parado.',
    },
    tags: ['Robótica', 'Control', 'ESP32', 'Física', 'TypeScript', 'Three.js'],
    links: {
      codigo: GH + 'esp32-virtual-lab',
      pdf: pdf('esp32-virtual-lab', 'docs/ESP32-Virtual-Lab-y-Proteo-avances.pdf'),
      demo: 'https://esp32-virtual-lab.rcesarvillalobosp.workers.dev/?ejemplo=proteo', demoTxt: 'Probar Proteo',
      demo2: 'https://esp32-virtual-lab.rcesarvillalobosp.workers.dev/', demo2Txt: 'Abrir el laboratorio',
    },
  },
  {
    id: 'rf-workbench', que: 'Diseño de RF y antenas', t: 'RF Engineering Workbench', sub: 'Análisis y diseño de sistemas de radiofrecuencia', cat: ['rf'], img: '/img/rf-workbench.webp', destacado: true,
    d: 'Carta de Smith interactiva, adaptación de impedancias, líneas de transmisión, parámetros S, calibración, TDR y conexión a analizadores vectoriales.',
    sirve: 'Diseñar redes de adaptación de antenas y amplificadores, estudiar líneas y parámetros S, y preparar o interpretar mediciones con NanoVNA, LibreVNA o equipos SCPI.',
    tags: ['Carta de Smith', 'Parámetros S', 'VNA', 'Python', 'Electron'],
    links: { codigo: GH + 'rf-engineering-workbench', pdf: pdf('rf-engineering-workbench', 'docs/Presentacion-RF-Engineering-Workbench.pdf'), demo: GH + 'rf-engineering-workbench-releases/releases/latest', demoTxt: 'Descargar' },
  },
  {
    id: 'radio-mobile', que: 'Planificación de radioenlaces', t: 'Radio Mobile NG', sub: 'Planificación de radioenlaces y cobertura', cat: ['rf', 'movil'], img: '/img/radio-mobile.webp', destacado: true,
    d: 'Radioenlaces, coberturas, interferencia y disponibilidad con Longley-Rice (ITM), Hata y recomendaciones UIT-R sobre terreno Copernicus de 30 m.',
    sirve: 'Decidir dónde instalar antenas y repetidoras, con qué altura y potencia, comprobando línea de vista, zonas de Fresnel y margen antes de ir a campo.',
    tags: ['Propagación', 'ITM', 'UIT-R', 'Fresnel', 'TypeScript'],
    links: { codigo: GH + 'RadioMobileApp', pdf: pdf('RadioMobileApp', 'docs/Radio-Mobile-NG.pdf') },
  },
  {
    id: 'enlace', que: 'Control de obras de campo', t: 'Enlace de Campo', sub: 'Operaciones de campo en telecomunicaciones', cat: ['campo'], img: '/img/enlace.webp',
    d: 'Checklists guiados de empalme de fibra, ONT GPON, torres y sitios con mediciones validadas; manuales, certificaciones de altura e inventario por zona.',
    sirve: 'Organizar y auditar el trabajo de las cuadrillas: qué se instaló, con qué mediciones, quién lo hizo y con qué material.',
    tags: ['Fibra óptica', 'GPON', 'Torres', 'Trabajo en altura'],
    links: { codigo: GH + 'enlace-de-campo', pdf: pdf('enlace-de-campo', 'docs/Enlace-de-Campo.pdf'), demo: 'https://rcesarvillalobosp-sys.github.io/enlace-de-campo/' },
  },
  {
    id: 'rf-drive', que: 'Análisis de drive test LTE', t: 'RF Drive Analyzer', sub: 'Análisis de drive test LTE', cat: ['movil'], img: '/img/rf-drive.webp',
    d: 'Clasifica RSRP, RSRQ y SINR, detecta zonas problemáticas por clustering geográfico y analiza handovers tardíos, prematuros y ping-pong.',
    sirve: 'Convertir las mediciones de una campaña de drive test en un diagnóstico accionable para la optimización de la red móvil.',
    tags: ['Drive test', 'LTE', 'Handover', 'pandas', 'DBSCAN'],
    links: { codigo: GH + 'rf-drive-analyzer', pdf: pdf('rf-drive-analyzer', 'docs/RF-Drive-Analyzer.pdf') },
  },
  {
    id: 'ncc', que: 'Gestión de redes multimarca', t: 'Network Command Center', sub: 'Gestión de routers y switches multimarca', cat: ['redes'], img: '/img/ncc.webp', destacado: true,
    d: 'Inventario, puertos, tráfico, diagnóstico, comandos con respaldo previo y auditoría de seguridad para MikroTik, Cisco, Huawei y SNMP.',
    sirve: 'Saber qué hay conectado en la red, detectar configuraciones inseguras y aplicar cambios sin riesgo de dejar la red fuera de servicio.',
    tags: ['MikroTik', 'Cisco', 'Huawei', 'SNMP', 'FastAPI', 'React'],
    links: { codigo: GH + 'network-command-center', pdf: pdf('network-command-center', 'docs/Network-Command-Center.pdf') },
  },
  {
    id: 'wifi-presence', que: 'Detección de personas por Wi-Fi', t: 'Presencia por Wi-Fi', sub: 'Detección de personas con el CSI de un ESP32', cat: ['rf', 'ing'], img: '/img/wifi-presence.webp',
    d: 'Firmware para un ESP32 que mide cómo cambia el canal Wi-Fi (CSI) entre el router y la placa e indica si hay alguien en la sala y si se mueve. Funciona con la sala vacía como referencia: la turbulencia entre subportadoras da el movimiento y el cambio del perfil de multitrayecto, la presencia. La decisión lleva histéresis. En el simulador se estudia además qué se puede saber con 4 a 8 ESP32: dónde está, cuánto mide y si es un adulto, un niño o un perro.',
    sirve: 'Encender luces o climatización según la ocupación de una sala, sin cámaras ni sensores PIR, e integrarlo en Home Assistant por MQTT. Se instala en una placa real desde el navegador. En el simulador se ven, lado a lado, el cuerpo real y lo que dicen los datos, con cada respuesta junto al número que la justifica.',
    resultados: {
      nota: 'Medidos en el simulador con 8 ESP32 (modelo de canal propio, 3 semillas de ruido). Falta validarlos con hardware real.',
      filas: [
        ['¿Se mueve o está quieto?', '100 % de aciertos'],
        ['Adulto frente a niño o perro, por la altura', '98–100 %, altura del adulto ±5 cm'],
        ['Niño o perro, quieto, por el ritmo respiratorio', '98–100 %'],
        ['Posición: nube de probabilidad (filtro de Bayes)', 'quieto ≈ 0,7 m, caminando ≈ 1 m; dentro del anillo ≈ 2 de cada 3 veces'],
        ['De 1 a 4 ESP32 en malla, caminando (2D)', 'cobertura 15 → 100 %, error 1,4 → 0,9 m'],
      ],
      limite: 'Caminando no se distingue un niño de un perro (solo «pequeño»), y en la realidad sus ritmos respiratorios pueden solaparse. El firmware real usa una placa y da presencia y movimiento, no posición ni tipo.',
    },
    tags: ['ESP32', 'CSI', 'RSSI', 'Tomografía', 'C', 'MQTT', 'Home Assistant'],
    links: {
      codigo: GH + 'esp32-wifi-presence',
      pdf: pdf('esp32-wifi-presence', 'docs/Presentacion-Deteccion-WiFi.pdf'),
      demo: 'https://esp32-virtual-lab.rcesarvillalobosp.workers.dev/?ejemplo=presencia&vista=3d', demoTxt: 'Ver la sala en 3D',
      demo2: 'https://presencia-wifi.rcesarvillalobosp.workers.dev/', demo2Txt: 'Instalar en mi ESP32',
    },
  },
  {
    id: 'cybercommand', que: 'Reconocimiento de redes', t: 'CyberCommand', sub: 'Reconocimiento de redes para auditorías', cat: ['redes'], img: '/img/cybercommand.webp',
    d: 'Genera los comandos de descubrimiento, puertos, servicios, web y DNS para auditorías autorizadas. No ejecuta nada por sí mismo.',
    sirve: 'Preparar sin errores el reconocimiento de una red propia o de laboratorio y documentar el procedimiento.',
    tags: ['Redes', 'Seguridad', 'Python'],
    links: { codigo: GH + 'cybercommand', pdf: pdf('cybercommand', 'docs/CyberCommand.pdf') },
  },
  {
    id: 'mathcore', que: 'Matemática de ingeniería', t: 'MathCore AI', sub: 'Matemática de ingeniería verificable', cat: ['ing'], img: '/img/mathcore.webp',
    d: '26 operaciones de cálculo, álgebra lineal, EDO, transformadas y métodos numéricos con pasos y verificación independiente.',
    sirve: 'Resolver problemas de ingeniería —circuitos RLC, señales, control— con método y comprobación explícitos.',
    tags: ['SymPy', 'FastAPI', 'Next.js'], links: {},
  },
  {
    id: 'folio', que: 'Editor de LaTeX', t: 'Folio', sub: 'Editor LaTeX con compilación local', cat: ['ing'], img: '/img/folio.webp',
    d: 'Editor LaTeX en el navegador con árbol de archivos, autocompletado, bibliografía, lista de errores y vista previa del PDF; compila en el propio equipo.',
    sirve: 'Redactar informes técnicos, tesis y artículos en LaTeX sin cuentas ni límites de compilación.',
    tags: ['LaTeX', 'Node.js', 'XeLaTeX', 'BibTeX'],
    links: { codigo: GH + 'folio-latex', pdf: pdf('folio-latex', 'docs/Folio.pdf') },
  },
  {
    id: 'kimi', otros: true, que: 'Facturación electrónica', t: 'Kimi', sub: 'Facturación electrónica SUNAT', cat: ['ing'], img: '/img/kimi.webp',
    d: 'Punto de venta, comprobantes electrónicos, inventario y caja para negocios peruanos; funciona sin internet.',
    sirve: 'Que un negocio venda y emita boletas y facturas válidas ante SUNAT desde una sola aplicación.',
    tags: ['SUNAT', 'FastAPI', 'PostgreSQL'],
    links: { codigo: GH + 'kimi', pdf: pdf('kimi', 'docs/Kimi.pdf'), demo: 'https://rcesarvillalobosp-sys.github.io/kimi/' },
  },
  {
    id: 'presupuesto', otros: true, que: 'Gasto público regional', t: 'Presupuesto Regional', sub: 'Datos abiertos del MEF', cat: ['ing'], img: '/img/presupuesto.webp',
    d: 'Explorador del presupuesto y la ejecución del gasto de los 25 gobiernos regionales del Perú.',
    sirve: 'Que cualquier ciudadano vea cuánto tiene su región, en qué lo gasta y qué tan rápido lo ejecuta.',
    tags: ['React', 'ETL', 'PWA'],
    links: { codigo: GH + 'presupuesto-regional', pdf: pdf('presupuesto-regional', 'docs/Presupuesto-Regional.pdf'), demo: 'https://rcesarvillalobosp-sys.github.io/presupuesto-regional/' },
  },
  {
    id: 'docufusion', otros: true, que: 'Unir y dividir PDF', t: 'DocuFusión', sub: 'Integridad documental en el navegador', cat: ['ing'], img: '/img/docufusion.webp',
    d: 'Unir, dividir y reordenar PDF con validación por capas y verificación de cada resultado, sin subir archivos.',
    sirve: 'Preparar expedientes en PDF con la garantía de que el resultado está completo y no dañado.',
    tags: ['PDF', 'TypeScript', 'Web Workers'],
    links: { codigo: GH + 'APPpdf', pdf: pdf('APPpdf', 'docs/DocuFusion.pdf'), demo: 'https://rcesarvillalobosp-sys.github.io/APPpdf/' },
  },
  {
    id: 'video', otros: true, que: 'Transcripción de audio y video', t: 'Video a Texto', sub: 'Transcripción local con Whisper', cat: ['ing'], img: '/img/video.webp',
    d: 'Transcribe video y audio en el navegador con modelos Whisper; exporta TXT y subtítulos SRT.',
    sirve: 'Obtener transcripciones privadas de clases, entrevistas o reuniones.',
    tags: ['Whisper', 'WebGPU'],
    links: { codigo: GH + 'audio_to_text', pdf: pdf('audio_to_text', 'docs/Video-a-Texto.pdf'), demo: 'https://rcesarvillalobosp-sys.github.io/audio_to_text/' },
  },
  {
    id: 'mathix', otros: true, que: 'Fórmulas de pantalla a LaTeX', t: 'Mathix', sub: 'Recorte de pantalla a LaTeX', cat: ['ing'], portada: '∫',
    d: 'Convierte fórmulas visibles en pantalla a LaTeX con reconocimiento local y verificación cruzada.',
    sirve: 'Ahorrar la transcripción manual de fórmulas en informes y tesis.', tags: ['OCR', 'PySide6'], links: {},
  },
  {
    id: 'hand', otros: true, que: 'Presentaciones con gestos', t: 'Hand Tracking', sub: 'Presentaciones controladas con gestos', cat: ['ing'], portada: '✋',
    d: 'Diapositivas, puntero, anotaciones y zoom con gestos de la mano frente a la cámara, procesados localmente.',
    sirve: 'Exponer sin control remoto, de forma natural y privada.', tags: ['MediaPipe', 'OpenCV'], links: {},
  },
];

export const EXPERIENCIA = [
  { anio: '2026', puesto: 'SOFTEL', emp: 'TORRES E INFRAESTRUCTURA',
    fotos: [{ img: '/img/ref/torre-celular.webp', pie: "Torre autosoportada con antenas sectoriales y enlaces de microondas: el tipo de estructura donde se realizan montajes con trabajo en altura.", credito: "Cvmontuy · CC BY-SA 4.0 · Wikimedia Commons", url: 'https://commons.wikimedia.org/wiki/File:Cell_Tower_Ciudad_del_Carmen2020.jpg' }],
    items: ['Montaje de antenas, radios y accesorios en torres con trabajo en altura.', 'Tendido y conexión de fibra óptica entre torre y gabinetes.', 'Liderazgo y compañerismo en cuadrilla para cumplir plazos con seguridad.'] },
  { anio: '2025', puesto: 'GEESEBE S.R.L.', emp: 'REDES MÓVILES',
    fotos: [{ img: '/img/ref/rrh-lte.webp', pie: "Unidad de radio remota (RRU) de una estación LTE: se instala junto a las antenas y se conecta a la banda base mediante fibra óptica.", credito: "OxfordScience · CC BY-SA 4.0 · Wikimedia Commons", url: 'https://commons.wikimedia.org/wiki/File:CableFree_LTE_Remote_Radio_Head_(RRH).jpg' }],
    items: ['TSS y TSSR: levantamiento técnico del sitio e informe de site survey.', 'Expedientes técnicos: planos y propuestas de cambio de tecnología a 4G/5G.', 'Swap e instalación de equipos Huawei 4G LTE / 5G NR.', 'Puesta en servicio: verificación de parámetros y registro de evidencias en la plataforma Huawei ISDP.'] },
  { anio: '2024', puesto: 'PERU MOBILE TELECOM S.A.C.', emp: 'RADIOCOMUNICACIONES · SECTOR MINERO (CERRO VERDE)',
    fotos: [{ img: '/img/ref/xpr4550.webp', pie: "Radio móvil Motorola serie XPR con micrófono de mano, como las instaladas en camionetas, buses y minivans.", credito: "BH-781 · CC BY-SA 4.0 · Wikimedia Commons", url: 'https://commons.wikimedia.org/wiki/File:XPR_4550.jpg' }, { img: '/img/ref/motorola-dr3000.webp', pie: "Repetidora Motorola en rack: recibe y retransmite para ampliar el alcance de la red de radio.", credito: "Gonzosft · CC BY 3.0 · Wikimedia Commons", url: 'https://commons.wikimedia.org/wiki/File:Motorola-DR3000.jpg' }, { img: '/img/ref/gp340.webp', pie: "Radio portátil Motorola GP340 en su cargador, usada por el personal en campo.", credito: "Englishsquare.pl Sp. z o.o. · CC BY-SA 3.0 · Wikimedia Commons", url: 'https://commons.wikimedia.org/wiki/File:GP340.jpg' }],
    items: ['Sistemas de radiocomunicación con equipos MOTOROLA: radios móviles, portátiles y repetidoras.', 'Sitios repetidores: integración de sistemas de energía solar, equipos de RF y monitoreo ambiental.', 'Gabinetes de telecomunicaciones: parte eléctrica y de telecomunicaciones.'] },
];

export const COMPETENCIAS = [
  ['Redes móviles', ['4G LTE', '5G NR', 'Equipos Huawei', 'Huawei ISDP', 'RRU / AAU', 'Antenas sectoriales', 'Jumpers RF']],
  ['Infraestructura', ['Torres', 'Trabajo en altura', 'Puesta a tierra', 'Seguridad']],
  ['Fibra óptica', ['Tendido', 'Conectorización', 'Enlaces CPRI', 'GPON']],
  ['Radiocomunicación', ['Equipos MOTOROLA', 'Sitios repetidores', 'Energía solar y baterías', 'Filtros RF y amplificadores', 'Gabinetes', 'VHF / UHF']],
  ['Ingeniería RF', ['Radioenlaces', 'Fresnel', 'RSRP · RSRQ · SINR', 'Carta de Smith']],
  ['Software e IA', ['Python', 'TypeScript', 'React', 'Linux', 'AutoCAD', 'Git', 'IA para automatización', 'Agentes y MCP']],
];
