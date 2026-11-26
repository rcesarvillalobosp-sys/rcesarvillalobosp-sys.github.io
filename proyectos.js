const GH = 'https://github.com/rcesarvillalobosp-sys/';
const PDF = (repo, ruta) => `${GH}${repo}/blob/main/${ruta}`;

window.PROYECTOS = [
  { t: 'RF Engineering Workbench', f: ['rf'], d: 'Aplicación de escritorio para análisis y diseño RF: carta de Smith, adaptación de impedancias, líneas de transmisión, parámetros S, calibración, TDR, antenas microstrip y conexión a VNA (NanoVNA, LibreVNA, SCPI).',
    tags: ['Smith', 'Parámetros S', 'VNA', 'Python', 'Electron'], repo: GH + 'rf-engineering-workbench', pdf: PDF('rf-engineering-workbench', 'docs/RF_Engineering_Workbench_Documentacion_Tecnica.pdf'), demo: GH + 'rf-engineering-workbench-releases/releases/latest', demoTxt: 'Descargar' },
  { t: 'Radio Mobile NG', f: ['rf', 'movil'], d: 'Planificación de radioenlaces y cobertura con Longley-Rice (ITM), Hata, UIT-R P.526/P.530/P.2108, terreno Copernicus de 30 m, interferencia SINR/RSRP y disponibilidad de microondas.',
    tags: ['Propagación', 'ITM', 'UIT-R', 'Leaflet', 'TypeScript'], repo: GH + 'RadioMobileApp', pdf: PDF('RadioMobileApp', 'docs/Radio-Mobile-NG.pdf') },
  { t: 'RF Drive Analyzer', f: ['movil'], d: 'Análisis de drive test LTE: niveles de RSRP, RSRQ y SINR, zonas problemáticas por clustering geográfico con acción sugerida y detección de handover tardío, prematuro y ping-pong.',
    tags: ['Drive test', 'LTE', 'Handover', 'pandas', 'DBSCAN'], repo: GH + 'rf-drive-analyzer', pdf: PDF('rf-drive-analyzer', 'docs/RF-Drive-Analyzer.pdf') },
  { t: 'Network Command Center', f: ['redes'], d: 'Administración y monitoreo de routers y switches MikroTik, Cisco y Huawei: inventario, puertos, tráfico, comandos con respaldo previo, auditoría de seguridad y control de acceso web.',
    tags: ['MikroTik', 'Cisco', 'SNMP', 'FastAPI', 'React'], repo: GH + 'network-command-center', pdf: PDF('network-command-center', 'docs/Network-Command-Center.pdf') },
  { t: 'Enlace de Campo', f: ['campo'], d: 'Operaciones de campo para empresas de telecomunicaciones: checklists de empalme de fibra, ONT GPON, torres y sitios con mediciones validadas; manuales, certificaciones e inventario.',
    tags: ['Fibra óptica', 'GPON', 'Torres', 'JavaScript'], repo: GH + 'enlace-de-campo', pdf: PDF('enlace-de-campo', 'docs/Enlace-de-Campo.pdf'), demo: 'https://rcesarvillalobosp-sys.github.io/enlace-de-campo/' },
  { t: 'Security Vision', f: ['redes'], d: 'Videovigilancia con IA sobre cámaras IP (RTSP/WebRTC) para supervisar el uso de EPP: detección, tracking, reglas temporales e incidentes con evidencia firmada.',
    tags: ['Video IP', 'RTSP', 'WebRTC', 'Visión', 'ONNX'], repo: GH + 'SECURITY_VISION', pdf: PDF('SECURITY_VISION', 'docs/presentacion/Security-Vision.pdf') },
  { t: 'CyberCommand', f: ['redes'], d: 'Generador local de comandos de reconocimiento de redes (hosts, puertos, servicios, web y DNS) para auditorías autorizadas y laboratorios. No ejecuta nada por sí mismo.',
    tags: ['Redes', 'Seguridad', 'Python'], repo: GH + 'cybercommand', pdf: PDF('cybercommand', 'docs/CyberCommand.pdf') },
  { t: 'Kimi', f: ['software'], d: 'Facturación electrónica SUNAT, punto de venta, caja e inventario que funciona sin internet en la computadora del negocio.',
    tags: ['SUNAT', 'FastAPI', 'PostgreSQL'], repo: GH + 'kimi', pdf: PDF('kimi', 'docs/Kimi.pdf'), demo: 'https://rcesarvillalobosp-sys.github.io/kimi/' },
  { t: 'Presupuesto Regional', f: ['software'], d: 'Explorador ciudadano del presupuesto y la ejecución del gasto de los 25 gobiernos regionales del Perú con datos abiertos del MEF.',
    tags: ['Datos abiertos', 'React', 'ETL'], repo: GH + 'presupuesto-regional', pdf: PDF('presupuesto-regional', 'docs/Presupuesto-Regional.pdf'), demo: 'https://rcesarvillalobosp-sys.github.io/presupuesto-regional/' },
  { t: 'DocuFusión', f: ['software'], d: 'Unir, separar y verificar PDF en el navegador, con un motor de integridad documental y sin subir archivos a servidores.',
    tags: ['PDF', 'TypeScript'], repo: GH + 'APPpdf', pdf: PDF('APPpdf', 'docs/DocuFusion.pdf'), demo: 'https://rcesarvillalobosp-sys.github.io/APPpdf/' },
  { t: 'Video a Texto', f: ['software'], d: 'Transcripción de video y audio con Whisper ejecutado localmente en el navegador; exporta TXT y subtítulos SRT.',
    tags: ['Whisper', 'WebGPU'], repo: GH + 'audio_to_text', pdf: PDF('audio_to_text', 'docs/Video-a-Texto.pdf'), demo: 'https://rcesarvillalobosp-sys.github.io/audio_to_text/' },
];

window.PRIVADOS = [
  ['MathCore AI', 'Motor matemático verificable con pasos y módulos de ingeniería'],
  ['Mathix', 'Recorte de pantalla a LaTeX con reconocimiento local'],
  ['Hand Tracking', 'Control de presentaciones con gestos (MediaPipe)'],
  ['Sinapsis', 'Notas enlazadas con grafo de conocimiento (móvil)'],
  ['TeXLocal', 'Editor LaTeX en el navegador con compilación local'],
  ['LectorMágico', 'App educativa de lectura para niños (Android)'],
  ['Score Crediticio', 'Estudio de viabilidad y prototipos de información crediticia'],
];
