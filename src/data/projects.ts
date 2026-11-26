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
      es: 'Una web gratis para preparar el TOEIC, hecha para estudiantes de ¡Supérate!.',
      en: 'A free TOEIC prep site built for ¡Supérate! students.',
    },
    summary: {
      es: 'Práctica por partes, simulacros con tiempo, progreso y WalterGPT, un tutor con IA. React, Supabase, Groq y login con Microsoft.',
      en: 'Practice by part, timed mock tests, progress, and WalterGPT, an AI tutor. React, Supabase, Groq, and Microsoft sign-in.',
    },
    stack: ['React', 'Supabase', 'Groq', 'Tailwind', 'Vercel'],
    status: { es: 'Publicado · v1.0', en: 'Published · v1.0' },
    demo: 'https://toeicito.vercel.app',
    repoPrivate: true,
    cover: toeicitoCover,
    coverAlt: {
      es: 'Inicio de Toeicito con la misión del día y WalterGPT.',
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
            es: 'Los estudiantes de ¡Supérate! presentan el TOEIC Listening & Reading, pero los libros y cursos cuestan. Casi todos estudian desde el celular, con datos limitados y sin saber por dónde empezar.',
            en: '¡Supérate! students take the TOEIC Listening & Reading, but prep books and courses cost money. Most study on a phone with limited data, with no clear idea of what to practice first.',
          },
        ],
      },
      {
        title: { es: 'La solución', en: 'The solution' },
        body: [
          {
            es: 'Toeicito junta todo gratis en un solo lugar: práctica de las siete partes, simulacros con tiempo, progreso por parte y WalterGPT, un tutor que explica en español. Entrás con la cuenta de Microsoft del programa, sin crear otra contraseña.',
            en: 'Toeicito puts it all in one place for free: practice for all seven parts, timed mock tests, progress by part, and WalterGPT, an AI tutor that explains in Spanish. You sign in with the program’s Microsoft account, no new password needed.',
          },
        ],
      },
      {
        title: { es: 'Mi rol', en: 'My role' },
        body: [
          {
            es: 'Fui creador y desarrollador. Definí el producto, diseñé las pantallas, hice el frontend en React, el esquema y las reglas de Supabase, la función que habla con Groq, el panel de administración y el despliegue. Claude Code me ayudó a escribir código. Las decisiones, el diseño y las pruebas los hice yo.',
            en: 'I was the creator and developer. I defined the product, designed the screens, built the React frontend, the Supabase schema and rules, the function that talks to Groq, the admin panel, and the deployment. Claude Code helped me write code; the decisions, design, and testing were mine.',
          },
        ],
      },
      {
        title: { es: 'Decisiones', en: 'Decisions' },
        body: [
          {
            es: 'El contenido es original. Lo reviso con dos pasadas de IA y con reportes de los estudiantes. Las fotos son CC0 y guardo autor y fuente. Los audios los genero con Piper para no depender de las voces del navegador. La base solo deja entrar correos del programa y cada estudiante ve nada más sus datos. Con un límite diario de mensajes, la IA cuesta cero.',
            en: 'The content is original. I check it with two AI passes and student reports. Photos are CC0 and I keep the author and source. I generate audio with Piper so it doesn’t depend on browser voices. The database only accepts program emails and each student sees only their own data. A daily message limit keeps AI costs at zero.',
          },
        ],
      },
      {
        title: { es: 'Resultados', en: 'Results' },
        body: [
          {
            es: 'La versión 1.0 ya está en toeicito.vercel.app: 730 preguntas, 48 fotos, 176 audios, simulacros, progreso y panel de métricas. El login con Microsoft funciona en producción y el aviso de privacidad cubre a menores de edad.',
            en: 'Version 1.0 is up at toeicito.vercel.app with 730 questions, 48 photos, 176 audio clips, mock tests, progress, and a metrics panel. Microsoft sign-in works in production, and the privacy notice covers minors.',
          },
        ],
      },
      {
        title: { es: 'Lo que aprendí', en: 'What I learned' },
        body: [
          {
            es: 'Aprendí a diseñar para un celular barato con datos limitados y a cuidar los datos de menores. También a medir cuánto cuesta cada función de IA antes de prometerla.',
            en: 'I learned to design for a cheap phone with limited data and to be careful with minors’ data. Also to check what each AI feature costs before promising it.',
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
    order: 3,
    role: { es: 'Creador y líder del grupo de desarrollo', en: 'Creator and development lead' },
    tagline: {
      es: 'La app que aparta el dinero de la comida antes de que se lo coma el mes.',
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
            es: 'Cuando se acaba la quincena, la comida es lo primero que se aprieta. El dinero del súper compite con la luz, el agua, el bus y la cuota. Nunca queda claro cuánto queda para comer.',
            en: 'When the paycheck runs out, food is the first thing to tighten. Grocery money competes with electricity, water, the bus, and the monthly bill. You never know how much is left for food.',
          },
        ],
      },
      {
        title: { es: 'La solución', en: 'The solution' },
        body: [
          {
            es: 'Asentli aparta el dinero de la canasta básica en una billetera segura, compara precios entre cadenas, devuelve cashback y trae un asistente. Con la tarjeta AsentliCard cargás, comprás y ves el beneficio.',
            en: 'Asentli sets aside the basic food budget in a safe wallet, compares prices across chains, gives cashback, and has an assistant. With the AsentliCard you load it, buy, and see the benefit.',
          },
        ],
      },
      {
        title: { es: 'Mi rol', en: 'My role' },
        body: [
          {
            es: 'Fui creador y líder del grupo de desarrollo. Hice la landing bilingüe en React, la identidad visual y el prototipo WebXR de la compra semanal. Coordiné el trabajo de la app móvil y el pitch para la expo.',
            en: 'I was the creator and development lead. I built the bilingual React landing page, the visual identity, and the WebXR weekly-shopping prototype. I coordinated the mobile app work and the expo pitch.',
          },
        ],
      },
      {
        title: { es: 'Decisiones', en: 'Decisions' },
        body: [
          {
            es: 'La landing es bilingüe y mobile-first. Revisé el contraste y los estados de foco desde el inicio. En el prototipo VR puse teletransporte y un modo escritorio para que la demo sirva en un visor o en una computadora. En el pitch digo claro qué existe hoy y qué llega con un banco aliado.',
            en: 'The landing is bilingual and mobile-first. I checked contrast and focus states from the start. In the VR prototype I chose teleportation and a desktop mode so the demo works on a headset or a computer. The pitch is clear about what exists today and what arrives with a banking partner.',
          },
        ],
      },
      {
        title: { es: 'Resultados', en: 'Results' },
        body: [
          {
            es: 'La landing está en asentli-web.vercel.app, la app móvil está en Expo y el prototipo VR se usó en expos. El equipo presentó Asentli con una demo que funciona y un guion de tres partes.',
            en: 'The landing is live at asentli-web.vercel.app, the mobile app is in Expo, and the VR prototype was used at expos. The team presented Asentli with a working demo and a three-part script.',
          },
        ],
      },
      {
        title: { es: 'Lo que aprendí', en: 'What I learned' },
        body: [
          {
            es: 'A liderar un equipo y repartir el trabajo, a no agrandar el alcance cuando hay una expo de por medio y a explicar una fintech sin prometer lo que todavía no hace.',
            en: 'To lead a team and split the work, to keep the scope steady when an expo is coming, and to explain a fintech without promising what it doesn’t do yet.',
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
    order: 2,
    role: { es: 'Investigación, estrategia y desarrollo web', en: 'Research, strategy and web development' },
    tagline: {
      es: 'Una red de inclusión laboral que empieza por el puesto, no por el currículum.',
      en: 'A labor inclusion network that starts with the job, not the résumé.',
    },
    summary: {
      es: 'Landing accesible, estudio de viabilidad con datos verificados y plan de piloto a 90 días para conectar a personas con discapacidad con trabajos que sí puedan hacer.',
      en: 'Accessible landing page, viability study with verified data, and a 90-day pilot plan to connect people with disabilities to jobs they can actually do.',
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
            es: 'El Censo 2024 registró 281,456 personas con al menos una limitación funcional en El Salvador. Solo el 24.9 % de las personas con discapacidad de 10 años o más tiene empleo, frente al 51.2 % general. Otras 203,536 están fuera de la fuerza laboral. La ley existe, pero el capítulo sancionador nunca operó.',
            en: 'The 2024 census counted 281,456 people with at least one functional limitation in El Salvador. Only 24.9% of people with disabilities aged 10 or older are employed, versus 51.2% overall, and 203,536 are outside the labor force. The law exists, but its sanctioning chapter never worked.',
          },
        ],
      },
      {
        title: { es: 'La solución', en: 'The solution' },
        body: [
          {
            es: 'AbleUp empieza por el puesto, no por el CV. Mira qué ajustes necesita, verifica cuáles tiene la empresa, cruza habilidades y ruta de transporte, y acompaña los primeros 90 días. La persona decide qué muestra y el consentimiento va por escrito.',
            en: 'AbleUp starts with the job, not the résumé. It checks which adjustments are needed, verifies which ones the company already has, matches skills and commute, and follows up for the first 90 days. The person decides what to show, and consent is in writing.',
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
        title: { es: 'Decisiones', en: 'Decisions' },
        body: [
          {
            es: 'Quité las afirmaciones que no podía sostener, como «primera plataforma integral». Cambié el argumento: de multas a retención, productividad y ahorro en adaptación. Cada cifra tiene fuente y cada supuesto va marcado. La landing se diseñó con WCAG 2.2 AA desde el primer commit.',
            en: 'I removed claims I couldn’t support, like “first comprehensive platform,” and changed the argument: from fines to retention, productivity, and savings on accommodations. Every figure has a source and every assumption is marked. The landing page was designed for WCAG 2.2 AA from the first commit.',
          },
        ],
      },
      {
        title: { es: 'Resultados', en: 'Results' },
        body: [
          {
            es: 'Una landing que funciona y un plan con compuertas a los días 15, 30, 60 y 90. El piloto mide retención, no solo colocación, y contempla tres empresas y treinta perfiles.',
            en: 'A working landing page and a plan with gates at days 15, 30, 60, and 90. The pilot measures retention, not just placement, and covers three companies and thirty profiles.',
          },
        ],
      },
      {
        title: { es: 'Lo que aprendí', en: 'What I learned' },
        body: [
          {
            es: 'A separar una necesidad social de la disposición a pagar, a citar datos antes de sacar conclusiones y a meter la accesibilidad desde el principio, no al final.',
            en: 'To separate a social need from willingness to pay, to cite data before drawing conclusions, and to build accessibility into the product from the start, not as a last check.',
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
      es: 'Invertir en un negocio pequeño, visto desde la misma calle.',
      en: 'Investing in a small business, seen from the street where it happens.',
    },
    summary: {
      es: 'Experiencia WebXR donde una inversión transforma tres puestos de una calle salvadoreña. Funciona en visor o con teclado y mouse.',
      en: 'A WebXR experience where an investment transforms three businesses on a Salvadoran street. Works on a headset or with keyboard and mouse.',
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
      es: 'Agente personal en Python: varios proveedores de IA, herramientas, MCP, voz y Telegram. Si uno falla, pasa al siguiente.',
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
      es: 'Un kit reversible para revivir una Android TV vieja.',
      en: 'A reversible kit to bring an old Android TV back to life.',
    },
    summary: {
      es: 'Saca las apps basura y los servicios, guarda un respaldo y restaura todo con un comando.',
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
      es: 'Lector de escritorio: podés elegir entre edge-tts, Piper local o voz robótica y escuchar el texto por partes para copiarlo a mano.',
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
