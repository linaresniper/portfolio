import type { Lang } from '../i18n/ui';

export type Bilingual = Record<Lang, string>;

export const site = {
  name: 'Rodrigo Linares',
  fullName: 'Rodrigo Adalid Linares Salguero',
  email: 'rodrigolinares674@gmail.com',
  phone: '7728 7391',
  github: 'https://github.com/linaresniper',
  linkedin: 'https://www.linkedin.com/in/rodrigo-linares-3a25b1452',
  location: {
    es: 'Lourdes, La Libertad, El Salvador',
    en: 'Lourdes, La Libertad, El Salvador',
  } satisfies Bilingual,
  role: {
    es: 'Estudiante, desarrollador web y programador',
    en: 'Student, web developer and programmer',
  } satisfies Bilingual,
  availability: {
    es: 'Disponible para pasantías en empresas',
    en: 'Available for company internships',
  } satisfies Bilingual,
  education: {
    school: '¡Supérate! Hilasal',
    program: {
      es: 'Bachillerato con formación en inglés, informática y valores',
      en: 'High school with training in English, computing and values',
    } satisfies Bilingual,
    period: {
      es: 'En curso · graduación 2027',
      en: 'In progress · class of 2027',
    } satisfies Bilingual,
    note: {
      es: 'Programa de becas para jóvenes de El Salvador. Formación intensiva en inglés, informática y valores.',
      en: 'Scholarship program for young people in El Salvador. Intensive training in English, computing and values.',
    } satisfies Bilingual,
  },
  languages: [
    { name: { es: 'Español', en: 'Spanish' } satisfies Bilingual, level: { es: 'Nativo', en: 'Native' } satisfies Bilingual },
    { name: { es: 'Inglés', en: 'English' } satisfies Bilingual, level: 'B1–B2' },
  ],
};

export const skillGroups = [
  {
    title: { es: 'Frontend', en: 'Frontend' } satisfies Bilingual,
    items: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind', 'Vite', 'Astro'],
  },
  {
    title: { es: 'Datos y backend', en: 'Data & backend' } satisfies Bilingual,
    items: ['Supabase', 'PostgreSQL', 'SQL', 'Clerk', 'Edge Functions'],
  },
  {
    title: { es: 'IA y 3D', en: 'AI & 3D' } satisfies Bilingual,
    items: ['Groq', 'Gemini', 'Anthropic', 'MCP', 'Three.js', 'WebXR'],
  },
  {
    title: { es: 'Herramientas', en: 'Tools' } satisfies Bilingual,
    items: ['Git', 'GitHub', 'Vercel', 'Figma', 'Playwright', 'Lighthouse', 'axe', 'NVDA', 'ffmpeg'],
  },
];

export const experience = [
  {
    role: { es: 'Creador y líder del grupo de desarrollo', en: 'Creator and development lead' } satisfies Bilingual,
    org: 'Asentli',
    period: '2026',
    desc: {
      es: 'Fintech de finanzas familiares. Lideré el desarrollo, construí la landing bilingüe, la identidad visual y el prototipo WebXR de compra semanal.',
      en: 'Family finance fintech. Led development, built the bilingual landing page, visual identity, and the WebXR weekly-shopping prototype.',
    } satisfies Bilingual,
  },
  {
    role: { es: 'Creador y desarrollador', en: 'Creator and developer' } satisfies Bilingual,
    org: 'Toeicito',
    period: '2026',
    desc: {
      es: 'Web gratuita para preparar el TOEIC. Producto, diseño, frontend en React, Supabase, tutor con IA y despliegue.',
      en: 'Free TOEIC prep site. Product, design, React frontend, Supabase, AI tutor, and deployment.',
    } satisfies Bilingual,
  },
  {
    role: { es: 'Investigación, estrategia y desarrollo web', en: 'Research, strategy and web development' } satisfies Bilingual,
    org: 'AbleUp',
    period: '2026',
    desc: {
      es: 'Estudio de viabilidad con fuentes verificadas, plan de piloto a 90 días y landing accesible.',
      en: 'Viability study with verified sources, a 90-day pilot plan, and an accessible landing page.',
    } satisfies Bilingual,
  },
  {
    role: { es: 'Prototipo de realidad virtual', en: 'Virtual reality prototype' } satisfies Bilingual,
    org: 'FOUNDY',
    period: '2026',
    desc: {
      es: 'Experiencia WebXR que muestra cómo una inversión transforma tres puestos de una calle salvadoreña.',
      en: 'WebXR experience showing how an investment transforms three businesses on a Salvadoran street.',
    } satisfies Bilingual,
  },
];

export const principles = [
  {
    title: { es: 'Primero que funcione', en: 'Make it work first' } satisfies Bilingual,
    body: {
      es: 'Un producto bonito que no resuelve nada es una maqueta. Empiezo por el flujo real y después pulo.',
      en: 'A pretty product that solves nothing is a mockup. I start with the real flow and polish after.',
    } satisfies Bilingual,
  },
  {
    title: { es: 'La accesibilidad no es un extra', en: 'Accessibility isn’t an extra' } satisfies Bilingual,
    body: {
      es: 'Teclado, lector de pantalla, contraste y 320 px de ancho. Si no funciona ahí, no funciona.',
      en: 'Keyboard, screen reader, contrast, and 320 px wide. If it doesn’t work there, it doesn’t work.',
    } satisfies Bilingual,
  },
  {
    title: { es: 'Los datos se citan', en: 'Cite your data' } satisfies Bilingual,
    body: {
      es: 'En AbleUp cada cifra tiene fuente y cada supuesto está marcado. Prefiero decir «no lo sé» a inventar.',
      en: 'In AbleUp every figure has a source and every assumption is marked. I’d rather say “I don’t know” than invent.',
    } satisfies Bilingual,
  },
  {
    title: { es: 'La IA es una herramienta', en: 'AI is a tool' } satisfies Bilingual,
    body: {
      es: 'La uso para escribir más rápido, pero las decisiones, el diseño y las pruebas son míos.',
      en: 'I use it to write faster, but the decisions, the design, and the testing are mine.',
    } satisfies Bilingual,
  },
];
