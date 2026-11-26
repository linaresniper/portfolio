import type { ImageMetadata } from 'astro';
import type { Bilingual } from './site';

import toeicitoCover from '../assets/projects/toeicito.webp';
import toeicitoPractica from '../assets/projects/toeicito-practica.webp';
import toeicitoWalter from '../assets/projects/toeicito-walter.webp';
import asentliCover from '../assets/projects/asentli.webp';
import asentliVr from '../assets/projects/asentli-vr-scene.webp';
import ableupCover from '../assets/projects/ableup.webp';
import foundyCover from '../assets/projects/foundy.webp';
import murphCover from '../assets/projects/murph.webp';
import teleCover from '../assets/projects/tele.webp';
import dictadoCover from '../assets/projects/dictado.webp';
import thecatapiCover from '../assets/projects/thecatapi.webp';

export type Category = 'producto' | 'ia' | 'herramientas' | 'fundamentos';

export interface Project {
  slug: string;
  title: string;
  year: string;
  category: Category;
  featured: boolean;
  order: number;
  role: Bilingual;
  tagline: Bilingual;
  summary: Bilingual;
  stack: string[];
  status: Bilingual;
  demo?: string;
  secondaryDemo?: { label: Bilingual; href: string };
  repo?: string;
  repoPrivate?: boolean;
  cover: ImageMetadata;
  coverAlt: Bilingual;
  gallery?: { src: ImageMetadata; alt: Bilingual }[];
  facts?: { label: Bilingual; value: Bilingual }[];
  sections?: { title: Bilingual; body: Bilingual[] }[];
}

export const projects: Project[] = [
  {
    slug: 'toeicito',
    title: 'Toeicito',
    year: '2026',
    category: 'producto',
    featured: true,
    order: 1,
    role: { es: 'Creador y desarrollador', en: 'Creator and developer' },
    tagline: {
      es: 'Una web gratuita para preparar el TOEIC, hecha para estudiantes de ¡Supérate!.',
      en: 'A free TOEIC prep site built for ¡Supérate! students.',
    },
    summary: {
      es: 'Práctica por parte, simulacros con tiempo, progreso y WalterGPT, un tutor con IA. React, Supabase, Groq y autenticación con Microsoft.',
      en: 'Part-by-part practice, timed mock tests, progress, and WalterGPT, an AI tutor. React, Supabase, Groq, and Microsoft auth.',
    },
    stack: ['React', 'Supabase', 'Groq', 'Tailwind', 'Vercel'],
    status: { es: 'Publicado · v1.0', en: 'Published · v1.0' },
    demo: 'https://toeicito.vercel.app',
    repoPrivate: true,
    cover: toeicitoCover,
    coverAlt: {
      es: 'Pantalla de inicio de Toeicito con la misión del día y WalterGPT.',
      en: 'Toeicito home screen with the daily mission and WalterGPT.',
    },
    gallery: [
      {
        src: toeicitoPractica,
        alt: {
          es: 'Práctica de la Parte 5 con pista y explicación en español.',
          en: 'Part 5 practice with a hint and explanation in Spanish.',
        },
      },
      {
        src: toeicitoWalter,
        alt: {
          es: 'WalterGPT en el celular explicando una respuesta.',
          en: 'WalterGPT on a phone explaining an answer.',
        },
      },
    ],
    facts: [
      { label: { es: 'Rol', en: 'Role' }, value: { es: 'Creador y desarrollador', en: 'Creator and developer' } },
      { label: { es: 'Año', en: 'Year' }, value: { es: '2026', en: '2026' } },
      { label: { es: 'Stack', en: 'Stack' }, value: { es: 'React · Supabase · Groq', en: 'React · Supabase · Groq' } },
      { label: { es: 'Estado', en: 'Status' }, value: { es: 'Publicado · v1.0', en: 'Published · v1.0' } },
    ],
    sections: [
      {
        title: { es: 'El problema', en: 'The problem' },
        body: [
          {
            es: 'Los estudiantes de ¡Supérate! presentan el TOEIC Listening & Reading, pero los libros y cursos de preparación cuestan. La mayoría estudia desde el celular, con datos limitados y sin una guía clara de qué practicar primero.',
            en: '¡Supérate! students take the TOEIC Listening & Reading, but prep books and courses cost money. Most study on a phone, with limited data and no clear guide on what to practice first.',
          },
        ],
      },
      {
        title: { es: 'La solución', en: 'The solution' },
        body: [
          {
            es: 'Toeicito junta en un solo lugar, gratis, la práctica de las siete partes, simulacros con tiempo, progreso por parte y WalterGPT, un tutor con IA que explica en español. Se entra con la cuenta de Microsoft del programa, sin crear contraseñas nuevas.',
            en: 'Toeicito brings together, for free, practice for all seven parts, timed mock tests, progress by part, and WalterGPT, an AI tutor that explains in Spanish. Students sign in with the program’s Microsoft account, with no new passwords.',
          },
        ],
      },
      {
        title: { es: 'Mi rol', en: 'My role' },
        body: [
          {
            es: 'Fui creador y desarrollador: definí el producto, diseñé las pantallas, construí el frontend en React, el esquema y las reglas de Supabase, la función que habla con Groq, el panel de administración y el despliegue. Usé Claude Code como asistente para escribir código; las decisiones, el diseño y las pruebas fueron míos.',
            en: 'I was the creator and developer: I defined the product, designed the screens, built the React frontend, the Supabase schema and rules, the function that talks to Groq, the admin panel, and the deployment. I used Claude Code as an assistant to write code; the decisions, design, and testing were mine.',
          },
        ],
      },
      {
        title: { es: 'Decisiones que importan', en: 'Decisions that matter' },
        body: [
          {
            es: 'El contenido es original y se revisa con dos pasadas de IA y reportes de estudiantes. Las fotos son CC0 y guardan autor y fuente. Los audios se generan con Piper para no depender de las voces del navegador. La base solo deja entrar correos del programa y cada estudiante ve únicamente sus datos. Un límite diario de mensajes mantiene el costo de la IA en cero.',
            en: 'The content is original and checked with two AI passes and student reports. Photos are CC0 and keep author and source. Audio is generated with Piper so it doesn’t depend on browser voices. The database only allows program emails, and each student sees only their own data. A daily message limit keeps AI costs at zero.',
          },
        ],
      },
      {
        title: { es: 'Resultados', en: 'Results' },
        body: [
          {
            es: 'La versión 1.0 está publicada en toeicito.vercel.app con 730 preguntas, 48 fotos, 176 audios, simulacros, progreso y panel de métricas. El inicio de sesión con Microsoft funciona en producción y el aviso de privacidad cubre a menores de edad.',
            en: 'Version 1.0 is live at toeicito.vercel.app with 730 questions, 48 photos, 176 audio clips, mock tests, progress, and a metrics panel. Microsoft sign-in works in production, and the privacy notice covers minors.',
          },
        ],
      },
      {
        title: { es: 'Lo que aprendí', en: 'What I learned' },
        body: [
          {
            es: 'A diseñar para un celular de gama baja y con datos limitados, a tratar datos de menores con cuidado y a medir el costo de cada función de IA antes de prometerla.',
            en: 'To design for a low-end phone with limited data, to handle minors’ data carefully, and to measure the cost of every AI feature before promising it.',
          },
        ],
      },
    ],
  },
  {
    slug: 'asentli',
    title: 'Asentli',
    year: '2026',
    category: 'producto',
    featured: true,
    order: 2,
    role: { es: 'Creador y líder del grupo de desarrollo', en: 'Creator and development lead' },
    tagline: {
      es: 'La app que aparta el dinero de la comida antes de que se lo coma el resto del mes.',
      en: 'The app that sets aside food money before the rest of the month eats it.',
    },
    summary: {
      es: 'Fintech de finanzas familiares: billetera de canasta básica, comparador de precios, cashback y una tarjeta. Landing bilingüe, app móvil y prototipo WebXR.',
      en: 'Family finance fintech: a basic-basket wallet, price comparison, cashback, and a card. Bilingual landing page, mobile app, and WebXR prototype.',
    },
    stack: ['React', 'React Native', 'Supabase', 'WebXR', 'Three.js'],
    status: { es: 'Landing publicada · app y VR', en: 'Landing live · app and VR' },
    demo: 'https://asentli-web.vercel.app',
    secondaryDemo: {
      label: { es: 'Prototipo VR', en: 'VR prototype' },
      href: 'https://asentli-vr.vercel.app',
    },
    repo: 'https://github.com/linaresniper/Asentli_web',
    cover: asentliCover,
    coverAlt: {
      es: 'Landing de Asentli con la frase «Tu canasta básica, siempre asegurada».',
      en: 'Asentli landing page with the headline “Your basic basket, always secured.”',
    },
    gallery: [
      {
        src: asentliVr,
        alt: {
          es: 'Prototipo WebXR de la compra semanal en un supermercado.',
          en: 'WebXR weekly-shopping prototype inside a supermarket.',
        },
      },
    ],
    facts: [
      {
        label: { es: 'Rol', en: 'Role' },
        value: { es: 'Creador y líder de desarrollo', en: 'Creator and development lead' },
      },
      { label: { es: 'Año', en: 'Year' }, value: { es: '2026', en: '2026' } },
      {
        label: { es: 'Stack', en: 'Stack' },
        value: { es: 'React · Expo · Supabase · WebXR', en: 'React · Expo · Supabase · WebXR' },
      },
      {
        label: { es: 'Estado', en: 'Status' },
        value: { es: 'Landing publicada · app y VR', en: 'Landing live · app and VR' },
      },
    ],
    sections: [
      {
        title: { es: 'El problema', en: 'The problem' },
        body: [
          {
            es: 'Cuando la quincena se acaba, la comida es lo primero que se aprieta. El dinero del súper compite con la luz, el agua, el bus y la cuota del mes, y nunca queda claro cuánto hay para comer.',
            en: 'When the paycheck runs out, food is the first thing to tighten. Grocery money competes with electricity, water, the bus, and monthly bills, and it’s never clear how much is left for food.',
          },
        ],
      },
      {
        title: { es: 'La solución', en: 'The solution' },
        body: [
          {
            es: 'Asentli aparta el dinero de la canasta básica en una billetera segura, compara precios entre cadenas, devuelve cashback en compras y acompaña con un asistente. La tarjeta AsentliCard cierra el ciclo: cargar, comprar y ver el beneficio.',
            en: 'Asentli sets aside the basic food budget in a safe wallet, compares prices across chains, returns cashback on purchases, and includes an assistant. The AsentliCard closes the loop: load, buy, and see the benefit.',
          },
        ],
      },
      {
        title: { es: 'Mi rol', en: 'My role' },
        body: [
          {
            es: 'Fui creador y líder del grupo de desarrollo. Construí la landing bilingüe en React, la identidad visual y el prototipo WebXR de la compra semanal; coordiné el trabajo de la app móvil y el pitch para la expo.',
            en: 'I was the creator and development lead. I built the bilingual React landing page, the visual identity, and the WebXR weekly-shopping prototype; I coordinated the mobile app work and the expo pitch.',
          },
        ],
      },
      {
        title: { es: 'Decisiones que importan', en: 'Decisions that matter' },
        body: [
          {
            es: 'La landing es bilingüe y mobile-first. El contraste y los estados de foco se revisaron desde el inicio. En el prototipo VR elegí teletransporte y un modo de escritorio para que la demo funcione en un visor o en una computadora. Y el pitch dice con claridad qué existe hoy y qué llega con un banco aliado.',
            en: 'The landing is bilingual and mobile-first. Contrast and focus states were reviewed from the start. In the VR prototype I chose teleportation and a desktop mode so the demo works on a headset or a computer. And the pitch is clear about what exists today and what arrives with a banking partner.',
          },
        ],
      },
      {
        title: { es: 'Resultados', en: 'Results' },
        body: [
          {
            es: 'Landing publicada en asentli-web.vercel.app, app móvil en Expo y prototipo VR usado en exposiciones. El equipo presentó Asentli con una demo funcional y un guion de tres partes.',
            en: 'Landing live at asentli-web.vercel.app, a mobile app in Expo, and a VR prototype used at expos. The team presented Asentli with a working demo and a three-part script.',
          },
        ],
      },
      {
        title: { es: 'Lo que aprendí', en: 'What I learned' },
        body: [
          {
            es: 'A liderar un equipo y repartir el trabajo, a mantener el alcance de un producto cuando hay una expo de por medio y a explicar una fintech sin prometer lo que todavía no hace.',
            en: 'To lead a team and split the work, to keep a product’s scope when an expo is coming, and to explain a fintech without promising what it doesn’t do yet.',
          },
        ],
      },
    ],
  },
  {
    slug: 'ableup',
    title: 'AbleUp',
    year: '2026',
    category: 'producto',
    featured: true,
    order: 3,
    role: { es: 'Investigación, estrategia y desarrollo web', en: 'Research, strategy and web development' },
    tagline: {
      es: 'Una red de inclusión laboral que empieza por el puesto, no por el currículum.',
      en: 'A labor inclusion network that starts with the job, not the résumé.',
    },
    summary: {
      es: 'Landing accesible, estudio de viabilidad con datos verificados y plan de piloto a 90 días para conectar personas con discapacidad con empleos que sí pueden desempeñar.',
      en: 'Accessible landing page, viability study with verified data, and a 90-day pilot plan to connect people with disabilities to jobs they can truly do.',
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'WCAG 2.2 AA', 'Investigación'],
    status: { es: 'Landing + plan de piloto', en: 'Landing + pilot plan' },
    demo: 'https://ableup.vercel.app',
    repo: 'https://github.com/linaresniper/ableup',
    cover: ableupCover,
    coverAlt: {
      es: 'Landing de AbleUp con el titular «Su talento, en un puesto que sí funciona para usted».',
      en: 'AbleUp landing page with the headline “Your talent, in a job that actually works for you.”',
    },
    facts: [
      {
        label: { es: 'Rol', en: 'Role' },
        value: { es: 'Investigación, estrategia y web', en: 'Research, strategy and web' },
      },
      { label: { es: 'Año', en: 'Year' }, value: { es: '2026', en: '2026' } },
      { label: { es: 'Stack', en: 'Stack' }, value: { es: 'HTML · CSS · JS · WCAG', en: 'HTML · CSS · JS · WCAG' } },
      {
        label: { es: 'Estado', en: 'Status' },
        value: { es: 'Landing + plan de piloto', en: 'Landing + pilot plan' },
      },
    ],
    sections: [
      {
        title: { es: 'El problema', en: 'The problem' },
        body: [
          {
            es: 'El Censo 2024 registró 281,456 personas con al menos una limitación funcional en El Salvador. Solo el 24.9 % de las personas con discapacidad de 10 años o más tiene empleo, frente al 51.2 % general, y 203,536 están fuera de la fuerza laboral. La ley existe, pero el capítulo sancionador nunca operó.',
            en: 'The 2024 census counted 281,456 people with at least one functional limitation in El Salvador. Only 24.9% of people with disabilities aged 10 or older are employed, versus 51.2% overall, and 203,536 are outside the labor force. The law exists, but its sanctioning chapter never worked.',
          },
        ],
      },
      {
        title: { es: 'La solución', en: 'The solution' },
        body: [
          {
            es: 'AbleUp empieza por el puesto, no por el currículum: diagnostica qué ajustes necesita, verifica cuáles tiene la empresa, cruza habilidades y ruta de transporte, y acompaña los primeros 90 días. La persona decide qué información muestra y el consentimiento es por escrito.',
            en: 'AbleUp starts with the job, not the résumé: it diagnoses which adjustments are needed, verifies which ones the company already has, matches skills and commute, and follows up for the first 90 days. The person decides what information to show, and consent is in writing.',
          },
        ],
      },
      {
        title: { es: 'Mi rol', en: 'My role' },
        body: [
          {
            es: 'Hice la investigación, el estudio de viabilidad con fuentes citadas, el modelo de negocio, el plan de piloto a 90 días y la landing accesible.',
            en: 'I did the research, the viability study with cited sources, the business model, the 90-day pilot plan, and the accessible landing page.',
          },
        ],
      },
      {
        title: { es: 'Decisiones que importan', en: 'Decisions that matter' },
        body: [
          {
            es: 'Quité las afirmaciones que no podía sostener, como «primera plataforma integral», y cambié el argumento de venta: de multas a retención, productividad y ahorro en adaptación. Cada cifra tiene fuente y cada supuesto está marcado. La landing se diseñó con WCAG 2.2 AA desde el primer commit.',
            en: 'I removed claims I couldn’t support, like “first comprehensive platform,” and changed the sales argument: from fines to retention, productivity, and savings on accommodations. Every figure has a source and every assumption is marked. The landing page was designed for WCAG 2.2 AA from the first commit.',
          },
        ],
      },
      {
        title: { es: 'Resultados', en: 'Results' },
        body: [
          {
            es: 'Una landing funcional y un plan con compuertas a los días 15, 30, 60 y 90. El piloto mide retención, no solo colocación, y contempla tres empresas y treinta perfiles.',
            en: 'A working landing page and a plan with gates at days 15, 30, 60, and 90. The pilot measures retention, not just placement, and covers three companies and thirty profiles.',
          },
        ],
      },
      {
        title: { es: 'Lo que aprendí', en: 'What I learned' },
        body: [
          {
            es: 'A separar una necesidad social de la disposición a pagar, a citar datos antes de sacar conclusiones y a diseñar accesibilidad como parte del producto, no como una revisión final.',
            en: 'To separate a social need from willingness to pay, to cite data before drawing conclusions, and to design accessibility as part of the product, not a final review.',
          },
        ],
      },
    ],
  },
  {
    slug: 'foundy',
    title: 'FOUNDY',
    year: '2026',
    category: 'producto',
    featured: false,
    order: 4,
    role: { es: 'Prototipo de realidad virtual', en: 'Virtual reality prototype' },
    tagline: {
      es: 'Invertir en un negocio pequeño, visto desde la calle donde ocurre.',
      en: 'Investing in a small business, seen from the street where it happens.',
    },
    summary: {
      es: 'Experiencia WebXR que muestra cómo una inversión transforma tres puestos de una calle salvadoreña. Funciona en visor o con teclado y mouse.',
      en: 'WebXR experience showing how an investment transforms three businesses on a Salvadoran street. Works on a headset or with keyboard and mouse.',
    },
    stack: ['React Three Fiber', 'WebXR', 'Three.js', 'Zustand'],
    status: { es: 'Prototipo', en: 'Prototype' },
    demo: 'https://foundy-vr.vercel.app',
    repo: 'https://github.com/linaresniper/foundy-prototipe',
    cover: foundyCover,
    coverAlt: {
      es: 'Calle salvadoreña en 3D con banderines y puestos, del prototipo FOUNDY.',
      en: '3D Salvadoran street with bunting and stalls from the FOUNDY prototype.',
    },
  },
  {
    slug: 'murph',
    title: 'Murph',
    year: '2026',
    category: 'ia',
    featured: false,
    order: 5,
    role: { es: 'Proyecto personal', en: 'Personal project' },
    tagline: {
      es: 'Un agente que vive en la terminal y no necesita que le expliques dos veces.',
      en: 'An agent that lives in the terminal and doesn’t need things explained twice.',
    },
    summary: {
      es: 'Agente personal en Python: varios proveedores de IA, herramientas, MCP, voz y Telegram. Si un proveedor falla, prueba el siguiente.',
      en: 'Personal agent in Python: multiple AI providers, tools, MCP, voice, and Telegram. If one provider fails, it tries the next.',
    },
    stack: ['Python', 'Groq', 'Gemini', 'Ollama', 'MCP', 'Telegram'],
    status: { es: 'En desarrollo', en: 'In development' },
    repo: 'https://github.com/linaresniper/murph',
    cover: murphCover,
    coverAlt: {
      es: 'Terminal de Murph con recordatorios, herramientas y cambio de modelo local.',
      en: 'Murph terminal with reminders, tools, and switching to a local model.',
    },
  },
  {
    slug: 'tele',
    title: 'tele',
    year: '2026',
    category: 'herramientas',
    featured: false,
    order: 6,
    role: { es: 'Proyecto personal', en: 'Personal project' },
    tagline: {
      es: 'Un kit reversible para devolverle la vida a una Android TV vieja.',
      en: 'A reversible kit to bring an old Android TV back to life.',
    },
    summary: {
      es: 'Limpia apps basura y servicios, guarda un respaldo y permite restaurar todo con un comando.',
      en: 'Cleans bloatware and services, saves a backup, and restores everything with one command.',
    },
    stack: ['Python', 'ADB', 'Android TV'],
    status: { es: 'Funcional', en: 'Working' },
    repo: 'https://github.com/linaresniper/tele',
    cover: teleCover,
    coverAlt: {
      es: 'Terminal de tele con el estado del televisor, la limpieza y la restauración.',
      en: 'tele terminal showing TV status, cleanup, and restore.',
    },
  },
  {
    slug: 'dictado',
    title: 'dictado',
    year: '2026',
    category: 'herramientas',
    featured: false,
    order: 7,
    role: { es: 'Proyecto personal', en: 'Personal project' },
    tagline: {
      es: 'Lee un texto en voz alta, trozo a trozo, con voces que corren en tu computadora.',
      en: 'Reads text aloud, chunk by chunk, with voices that run on your computer.',
    },
    summary: {
      es: 'Lector con interfaz de escritorio: elige entre edge-tts, Piper local o voz robótica y escucha el texto por fragmentos para copiarlo a mano.',
      en: 'Desktop reader: choose between edge-tts, local Piper, or a robotic voice, and listen to text in chunks to copy it by hand.',
    },
    stack: ['Python', 'Piper', 'edge-tts', 'Tkinter'],
    status: { es: 'Funcional', en: 'Working' },
    repo: 'https://github.com/linaresniper/dictado',
    cover: dictadoCover,
    coverAlt: {
      es: 'Ventana de dictado con la voz Piper seleccionada y el texto en lectura.',
      en: 'dictado window with the Piper voice selected and text being read.',
    },
  },
  {
    slug: 'thecatapi',
    title: 'THECATAPI',
    year: '2026',
    category: 'fundamentos',
    featured: false,
    order: 8,
    role: { es: 'Ejercicio de fundamentos', en: 'Fundamentals exercise' },
    tagline: {
      es: 'Consumir una API, manejar estados y no romper el diseño en el intento.',
      en: 'Consume an API, handle states, and don’t break the layout in the process.',
    },
    summary: {
      es: 'Galería de gatos con The Cat API: fetch, estados de carga y error, y diseño responsive.',
      en: 'Cat gallery with The Cat API: fetch, loading and error states, and responsive design.',
    },
    stack: ['HTML', 'CSS', 'JavaScript', 'API'],
    status: { es: 'Publicado', en: 'Published' },
    demo: 'https://thecatapi-sigma.vercel.app',
    repo: 'https://github.com/linaresniper/THECATAPI',
    cover: thecatapiCover,
    coverAlt: {
      es: 'Página de THECATAPI con la búsqueda de un gato y una foto cargada desde la API.',
      en: 'THECATAPI page with a cat search and a photo loaded from the API.',
    },
  },
];

export const featuredProjects = projects.filter((p) => p.featured).sort((a, b) => a.order - b.order);
export const archiveProjects = projects.filter((p) => !p.featured).sort((a, b) => a.order - b.order);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
