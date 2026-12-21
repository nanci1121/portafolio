// Contenido del portafolio. Los textos entre corchetes [ ] son marcadores
// pendientes de rellenar con datos reales (ver docs/portafolio-iteraciones.md).

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  problem: string;
  action: string;
  result: string;
  technologies: string[];
  /** Repositorio público principal. Si no hay, el código es privado. */
  repoUrl?: string;
  demoUrl?: string;
  extraLinks?: ProjectLink[];
  /** Texto que se muestra cuando el código no es público. */
  privateNote?: string;
}

export interface MiniProject {
  title: string;
  description: string;
  technologies: string[];
  repoUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const contactInfo = {
  email: process.env.NEXT_PUBLIC_EMAIL || 'mavipi@gmail.com',
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/venancio-morales-valle-ab2b6252',
  github: process.env.NEXT_PUBLIC_GITHUB_URL || 'https://github.com/nanci1121',
  /** Enlace al CV en PDF. Si no está definido, el botón no se muestra. */
  cvUrl: process.env.NEXT_PUBLIC_CV_URL || '',
};

export const profile = {
  name: 'Venancio Morales',
  fullName: 'Venancio Morales Valle',
  role: 'Técnico de sistemas y desarrollador full-stack',
  location: '[Ciudad], Cataluña · presencial, híbrido o remoto',
  valueProposition:
    'Automatizo la operación de empresas con software a medida e IA que se ejecuta en local: sin sacar los datos de la red y sobre la infraestructura que ya tienen.',
  summary:
    'Más de 5 años en Huayi administrando servidores, red, copias de seguridad y correo, y construyendo las herramientas que el equipo usa a diario: control documental con firma y auditoría, extracción de facturas con LLM o respuestas de correo asistidas.',
};

export const heroStats = [
  { value: '5+ años', label: 'sistemas y desarrollo' },
  { value: '25', label: 'repos públicos en GitHub' },
];

export const aboutParagraphs = [
  'Soy Venancio Morales. Como técnico de sistemas en Huayi ([año de inicio]–actualidad) me ocupo de lo que mantiene una empresa en marcha: servidores Linux y Windows, red, cámaras, copias de seguridad y Exchange. Cuando una tarea se repite, la convierto en una herramienta.',
  'Así nacieron una API para reiniciar en bloque las cámaras UniFi Protect, un sistema de copias para Proxmox Backup Server que avisa al móvil y un asistente que redacta respuestas de correo con un LLM local. En casa aplico lo mismo: un homelab con dos nodos Proxmox, monitorización y SIEM. En 2026 terminé el [nombre del máster] de BIG School con FacturaIA como proyecto final; antes cursé [CFGS de Desarrollo de Aplicaciones Multiplataforma, centro y año].',
  'Busco un puesto de [DevOps / ingeniero de plataforma / desarrollador full-stack] donde unir sistemas, desarrollo e IA aplicada.',
];

export const aboutHighlights = [
  {
    title: 'Sistemas en producción',
    description: 'Proxmox VE, Linux y Windows Server, Exchange 2019, UniFi Protect, Zabbix, Wazuh y copias 3-2-1.',
  },
  {
    title: 'IA que no sale de tu red',
    description: 'Ollama, RAG con pgvector y ChromaDB, servidores MCP y agentes guiados por reglas de negocio.',
  },
  {
    title: 'Software con pruebas',
    description: 'Tests unitarios, de integración y BDD con Cucumber, CI en GitHub Actions y despliegue con Docker.',
  },
];

export const featuredProjects: Project[] = [
  {
    slug: 'homelab',
    title: 'Homelab con Proxmox',
    tagline: 'Infraestructura autoalojada, monitorizada y con copias 3-2-1',
    category: 'Sistemas · Virtualización · Seguridad',
    problem:
      'Fotos, documentos, contraseñas, domótica y repositorios repartidos en nubes de terceros, sin monitorización ni copias capaces de sobrevivir a un disco roto o a un ransomware.',
    action:
      'Monté un clúster de dos nodos Proxmox VE con 16 contenedores LXC y máquinas virtuales: Gitea, Vaultwarden, Immich, Paperless-ngx, Home Assistant, AdGuard Home con DNS redundante y Caddy como proxy inverso con TLS automático. Añadí monitorización con Zabbix (SNMPv3 para el NAS), SIEM con Wazuh y VPN autoalojada con NetBird, y automaticé actualizaciones y comprobaciones con scripts en Bash y Python sobre la API de Proxmox.',
    result:
      'Copias diarias al NAS, en un SSD local y semanalmente en un disco desconectado; los servicios internos no se publican fuera de la LAN y cada alerta de Zabbix o Wazuh llega al móvil por Telegram o ntfy. Cada servicio tiene su informe en un repositorio versionado.',
    technologies: ['Proxmox VE', 'LXC', 'Caddy', 'Zabbix', 'Wazuh', 'NetBird', 'Bash', 'Python'],
    privateNote: 'Documentación en repositorio privado (contiene la topología de la red)',
  },
  {
    slug: 'facturaia',
    title: 'FacturaIA',
    tagline: 'Facturas que se registran solas y responden preguntas',
    category: 'Proyecto final de máster · Full-stack + IA',
    problem:
      'Autónomos y pymes copian a mano emisor, importe y fecha de cada PDF, y después no pueden preguntar a sus propios datos en qué se les va el dinero.',
    action:
      'Diseñé y construí una plataforma en TypeScript (React, Express, Prisma y PostgreSQL) que extrae los datos del PDF con un LLM intercambiable (Groq, Minimax u Ollama en local), clasifica gastos e ingresos y responde en lenguaje natural con RAG. Incluye roles de administrador, contable y usuario, Docker y CI/CD.',
    result:
      'Registrar una factura pasa de teclearla a revisar lo que ha extraído la IA ([X min → Y s] por factura). Proyecto final del máster, calificado con [nota].',
    technologies: ['TypeScript', 'React', 'Express', 'Prisma', 'PostgreSQL', 'RAG', 'Docker'],
    repoUrl: 'https://github.com/nanci1121/TFM-facturas-ts',
  },
  {
    slug: 'normflow',
    title: 'NormFlow',
    tagline: 'Control documental con aprobaciones, firma y auditoría',
    category: 'Gestión de calidad (QMS) · Full-stack',
    problem:
      'Un sistema de calidad exige demostrar qué versión de cada procedimiento está vigente, quién la aprobó y cuándo. Con carpetas compartidas y correos eso no se puede probar.',
    action:
      'Desarrollé un monorepo con API en Fastify, Prisma y PostgreSQL y frontend en React: ciclo borrador → revisión → aprobado → obsoleto, flujos de aprobación por categoría en orden estricto, firma electrónica registrada, documentos de acceso restringido y cuatro roles. Tests unitarios, de integración y funcionales en GitHub Actions.',
    result:
      'Cada cambio queda trazado (quién, qué y cuándo) y la auditoría se exporta directamente. [Nº de documentos o usuarios si está en uso en Huayi].',
    technologies: ['TypeScript', 'Fastify', 'Prisma', 'PostgreSQL', 'React', 'GitHub Actions'],
    repoUrl: 'https://github.com/nanci1121/normflow',
  },
  {
    slug: 'domotica',
    title: 'Domótica local con Home Assistant',
    tagline: 'Una casa que avisa sin depender de la nube',
    category: 'IoT · Automatización · Python',
    problem:
      'Aparatos de cinco fabricantes, cada uno con su app y su nube: nadie sabía cuándo acababa la lavadora, quién entraba por la puerta ni qué sensor se había quedado sin pila.',
    action:
      'Lo integré todo en Home Assistant: red Zigbee propia (Zigbee2MQTT con ConBee II), ESP32 con ESPHome como proxy Bluetooth y mando de infrarrojos, sensores Tuya BLE en local parcheando la integración, cerradura Nuki por MQTT y cámaras Tapo que graban en un NAS Synology. Además escribí una CLI en Python (REST y WebSocket) y una integración propia para Meteocat.',
    result:
      '39 automatizaciones en producción: aviso por Telegram y Alexa al terminar los electrodomésticos, foto al abrir la puerta y alerta de pila baja. Los sensores Bluetooth funcionan sin internet y toda la configuración está versionada en Git y documentada en Obsidian.',
    technologies: ['Home Assistant', 'Zigbee2MQTT', 'ESPHome', 'MQTT', 'Python', 'YAML'],
    extraLinks: [{ label: 'Integración Meteocat', url: 'https://github.com/nanci1121/meteocat-custom' }],
    privateNote: 'Configuración en repositorio privado (contiene datos de la vivienda)',
  },
  {
    slug: 'exchange-ia',
    title: 'Asistente de correo con IA local',
    tagline: 'Borradores de respuesta sin que el correo salga de la empresa',
    category: 'IA aplicada · RAG · MCP',
    problem:
      'Contestar consultas repetidas en Exchange consume horas cada semana, y los servicios de IA en la nube no son una opción con correo corporativo.',
    action:
      'Construí un asistente que lee el buzón de Exchange 2019, busca en la documentación interna con RAG (pgvector) y propone un borrador con un LLM local (Llama 3 o Qwen en Ollama). Expuse la lógica de Exchange como servidor MCP para reutilizarla desde otros agentes. Interfaz web en FastAPI y despliegue con Docker.',
    result:
      'Los borradores se generan sin que ningún correo salga de la red. [X % de borradores enviados sin cambios / X h ahorradas a la semana].',
    technologies: ['Python', 'FastAPI', 'Ollama', 'pgvector', 'MCP', 'Exchange', 'Docker'],
    repoUrl: 'https://github.com/nanci1121/conexion_exchange_ia',
    extraLinks: [{ label: 'Versión con servidor MCP', url: 'https://github.com/nanci1121/correo_exchange_ia_ollama' }],
  },
  {
    slug: 'invoice-audit-agent',
    title: 'Invoice Audit Agent',
    tagline: 'Un agente que audita facturas con reglas editables',
    category: 'Agentes de IA · Python',
    problem:
      'Extraer los datos de una factura no basta: el contable necesita saber si es correcta, si un precio se ha disparado y qué contarle a dirección.',
    action:
      'Diseñé un agente con FastAPI, PostgreSQL y Ollama (qwen2.5:3b) cuyo comportamiento se define en reglas y flujos en Markdown versionados: validar factura, detectar anomalías de precio o consumo y generar KPIs para dirección. Todo corre en Docker, con tests que verifican la carga de reglas.',
    result:
      'Cambiar una regla de auditoría es editar un Markdown, sin tocar código, y ninguna factura sale del equipo.',
    technologies: ['Python', 'FastAPI', 'Ollama', 'PostgreSQL', 'Chart.js', 'Docker'],
    repoUrl: 'https://github.com/nanci1121/TFM-Invoice-Intelligence',
  },
];

export const otherProjects: MiniProject[] = [
  {
    title: 'AudioLector',
    description: 'Convierte EPUB, PDF y TXT en MP3 con tres motores de voz intercambiables, uno sin conexión; 139 tests que no necesitan internet.',
    technologies: ['Python', 'FastAPI', 'pytest', 'TTS'],
  },
  {
    title: 'Reinicio de cámaras UniFi Protect',
    description: 'API y web con login que reinicia las cámaras en bloque o una a una y registra cada acceso en PostgreSQL.',
    technologies: ['Python', 'Flask', 'PostgreSQL', 'Docker'],
    repoUrl: 'https://github.com/nanci1121/unifi-camera-reset-api',
  },
  {
    title: 'Copias USB para Proxmox Backup Server',
    description: 'Copias entre discos USB por UUID con rsync o rclone en paralelo y aviso al móvil con ntfy al terminar.',
    technologies: ['Bash', 'rclone', 'Proxmox'],
    repoUrl: 'https://github.com/nanci1121/copias_USBs',
  },
  {
    title: 'Visor PST portátil',
    description: 'Lee archivos PST de Outlook desde el navegador; se distribuye como un único .exe que no requiere instalación.',
    technologies: ['Python', 'Outlook', 'PyInstaller'],
    repoUrl: 'https://github.com/nanci1121/pst-viewer-portable',
  },
  {
    title: 'App Entradas',
    description: 'Servidor de gestión de entradas con autenticación JWT, tiempo real con Socket.IO y PostgreSQL, dockerizado.',
    technologies: ['Node.js', 'Express', 'Socket.IO', 'PostgreSQL'],
    repoUrl: 'https://github.com/nanci1121/app_entradas',
  },
  {
    title: 'Gmail Attachment Downloader',
    description: 'Web para descargar adjuntos de Gmail por etiqueta con OAuth2, progreso en tiempo real y varias cuentas.',
    technologies: ['Python', 'FastAPI', 'Gmail API'],
    repoUrl: 'https://github.com/nanci1121/projectoGmail',
  },
  {
    title: 'Invoice Analyzer',
    description: 'Aplicación de escritorio con KPIs y gráficas de gasto por proveedor; SQLite local y builds para Linux y Windows.',
    technologies: ['Electron', 'React', 'Recharts', 'SQLite'],
    repoUrl: 'https://github.com/nanci1121/invoice-analyzer',
  },
  {
    title: 'Pedidos con arquitectura limpia',
    description: 'Microservicio de pedidos con DDD y arquitectura hexagonal: dominio, casos de uso, puertos y tests de aceptación.',
    technologies: ['TypeScript', 'Fastify', 'DDD'],
    repoUrl: 'https://github.com/nanci1121/clean-orders-ts',
  },
  {
    title: 'Servidor de agentes en Mac mini',
    description: 'Agente con RAG sobre ChromaDB que diagnostica la red, controla Home Assistant y dispara flujos de n8n.',
    technologies: ['Python', 'ChromaDB', 'n8n', 'Home Assistant'],
  },
];

export const skillGroups: SkillGroup[] = [
  { category: 'Lenguajes', items: ['TypeScript', 'Python', 'JavaScript', 'SQL', 'Bash', 'PowerShell'] },
  { category: 'Backend y APIs', items: ['Node.js', 'Fastify', 'Express', 'FastAPI', 'Flask', 'Prisma', 'REST', 'WebSockets'] },
  { category: 'Frontend', items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Electron'] },
  { category: 'IA aplicada', items: ['Ollama', 'RAG', 'pgvector', 'ChromaDB', 'MCP', 'n8n'] },
  { category: 'Datos', items: ['PostgreSQL', 'SQLite', 'MongoDB'] },
  { category: 'Sistemas e infraestructura', items: ['Proxmox VE', 'LXC', 'Docker', 'Linux (Debian)', 'Proxmox Backup Server', 'Caddy', 'Zabbix', 'Wazuh', 'NetBird', 'Exchange 2019', 'UniFi', 'GitHub Actions', 'Gitea'] },
  { category: 'IoT y domótica', items: ['Home Assistant', 'Zigbee2MQTT', 'ESPHome', 'MQTT', 'ESP32'] },
  { category: 'Calidad', items: ['Vitest', 'pytest', 'Cucumber (BDD)', 'DDD', 'Arquitectura hexagonal'] },
];
