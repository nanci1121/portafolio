import type { ComponentType, SVGProps } from 'react';

export interface Skill {
  name: string;
  category: string;
  iconName: string;
}

export interface Project {
  repoUrl: string;
  title: string;
  technologies: string[];
  fallbackDescription: string;
}

export const contactInfo = {
  email: process.env.NEXT_PUBLIC_EMAIL || 'mavipi@gmail.com',
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/in/venancio-morales-valle-ab2b6252',
  github: process.env.NEXT_PUBLIC_GITHUB_URL || 'https://github.com/nanci1121',
};

export const skills: Skill[] = [
  { name: 'Java', category: 'Lenguajes', iconName: 'JavaIcon' },
  { name: 'JavaScript', category: 'Lenguajes', iconName: 'JavaScriptIcon' },
  { name: 'Python', category: 'Lenguajes', iconName: 'PythonIcon' },
  { name: 'HTML', category: 'Lenguajes', iconName: 'HtmlIcon' },
  { name: 'CSS', category: 'Lenguajes', iconName: 'CssIcon' },
  { name: 'Node.js', category: 'Frameworks y librerías', iconName: 'NodeJsIcon' },
  { name: 'Flutter', category: 'Frameworks y librerías', iconName: 'FlutterIcon' },
  { name: 'Android', category: 'Entornos de desarrollo', iconName: 'AndroidIcon' },
  { name: 'Ansible', category: 'Entornos de desarrollo', iconName: 'AnsibleIcon' },
  { name: 'Docker', category: 'Infraestructura y DevOps', iconName: 'DockerIcon' },
  { name: 'Servidores', category: 'Infraestructura y DevOps', iconName: 'ServerIcon' },
  { name: 'Clientes', category: 'Infraestructura y DevOps', iconName: 'ClientIcon' },
  { name: 'PostgreSQL', category: 'Bases de datos', iconName: 'PostgreSqlIcon' },
  { name: 'Git', category: 'Control de versiones', iconName: 'GitIcon' },
  { name: 'RESTful APIs', category: 'Trabajo con APIs', iconName: 'RestApiIcon' },
  { name: 'WebSockets', category: 'Trabajo con APIs', iconName: 'WebSocketIcon' },
  { name: 'IA', category: 'Nube y tecnologías emergentes', iconName: 'AiIcon' },
];

export const projects: Project[] = [
  {
    repoUrl: 'https://github.com/nanci1121/normflow',
    title: 'normflow',
    technologies: ['TypeScript', 'Next.js', 'React'],
    fallbackDescription: 'Plataforma para la gestión y flujo normativo y documental (Normative + Flow), facilitando la organización y trazabilidad de procesos.',
  },
  {
    repoUrl: 'https://github.com/nanci1121/TFM-Invoice-Intelligence',
    title: 'TFM-Invoice-Intelligence',
    technologies: ['Python', 'IA', 'Procesamiento Documental'],
    fallbackDescription: 'Trabajo de Fin de Máster centrado en la extracción, categorización y análisis inteligente de facturas mediante modelos de IA.',
  },
  {
    repoUrl: 'https://github.com/nanci1121/invoice-analyzer',
    title: 'invoice-analyzer',
    technologies: ['JavaScript', 'Node.js', 'OCR'],
    fallbackDescription: 'Herramienta para el análisis automatizado, clasificación y validación de datos en facturas y documentos contables.',
  },
  {
    repoUrl: 'https://github.com/nanci1121/seguimiento_facturas',
    title: 'seguimiento_facturas',
    technologies: ['Python', 'TypeScript', 'Visualización de Datos'],
    fallbackDescription: 'Sistema de seguimiento y control de facturas con visualización gráfica interactiva de la evolución de gastos.',
  },
  {
    repoUrl: 'https://github.com/nanci1121/projectoGmail',
    title: 'projectoGmail',
    technologies: ['Python', 'Gmail API', 'Automatización'],
    fallbackDescription: 'Automatización e integración con la API de Gmail para la gestión eficiente de correos, extracción de datos y flujos automatizados.',
  },
];
