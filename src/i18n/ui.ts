export const languages = {
  es: 'Español',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const ui = {
  es: {
    nav: {
      work: 'Proyectos',
      about: 'Sobre mí',
      cv: 'CV',
      contact: 'Hablemos',
      home: 'Inicio',
    },
    meta: {
      home: {
        title: 'Rodrigo Linares · Estudiante y desarrollador web',
        description:
          'Portfolio de Rodrigo Linares, estudiante y desarrollador web en El Salvador. Acá muestro proyectos con React, Supabase, Python e IA.',
      },
      work: {
        title: 'Proyectos · Rodrigo Linares',
        description:
          'Ocho proyectos: productos, IA, WebXR y herramientas. Toeicito, Asentli y AbleUp tienen caso de estudio.',
      },
      about: {
        title: 'Sobre mí · Rodrigo Linares',
        description:
          'Rodrigo Linares, estudiante y desarrollador web en Lourdes, La Libertad. Cómo trabajo y qué quiero hacer después.',
      },
      cv: {
        title: 'CV · Rodrigo Linares',
        description:
          'Currículum de Rodrigo Linares. Educación, proyectos, habilidades e idiomas.',
      },
    },
    hero: {
      eyebrow: 'Estudiante · Desarrollador web · El Salvador',
      titles: [
        { title: 'Si no compila,', titleEm: 'es que no terminé.' },
        { title: 'Mi stack es', titleEm: 'café, consola y Ctrl+Z.' },
        { title: 'Le meto código', titleEm: 'hasta que sale.' },
        { title: 'Aprendo a fuerza', titleEm: 'y con la consola abierta.' },
        { title: 'Estudio dos jornadas', titleEm: 'y debuggeo la tercera.' },
        { title: 'Mi oficina es', titleEm: 'una laptop del gobierno.' },
      ],
      lead: 'Estudio bachillerato en el Complejo Educativo Soldado Oscar Antonio Ortiz Reyes y además voy a ¡Supérate! Hilasal, así que ando en jornada doble. Hago páginas y apps enteras: lo que se ve, lo que pasa atrás y la IA cuando hace falta. Las pruebo en un celular barato, porque es lo que usan mis compañeros.',
      ctaWork: 'Ver proyectos',
      ctaAbout: 'Sobre mí',
      status: 'Disponible para pasantías',
      location: 'Lourdes, La Libertad',
      portraitName: 'Rodrigo Linares',
      portraitMeta: 'El Salvador · 2026',
    },
    home: {
      workEyebrow: 'Primero esto',
      workTitle: 'Tres proyectos,',
      workTitleEm: 'tres problemas.',
      workLead:
        'Toeicito, Asentli y AbleUp. Me tocó ver los tres problemas de cerca: el examen caro, la comida que no alcanza y los trabajos que no existen para quien los necesita.',
      allProjects: 'Ver los 8 proyectos',
      archiveEyebrow: 'También',
      archiveTitle: 'Lo otro',
      archiveTitleEm: 'que hice.',
      archiveLead: 'Prototipos, herramientas y ejercicios. Todo tiene código, demo o las dos cosas.',
      stackEyebrow: 'Herramientas',
      stackTitle: 'Con qué',
      stackTitleEm: 'trabajo.',
      stackLead: 'Uso lo que pide el problema, no al revés. Estas son las que más ocupo.',
      cvEyebrow: 'Resumen',
      cvTitle: 'Lo que he',
      cvTitleEm: 'hecho.',
      cvLead:
        'No he trabajado en una empresa todavía. Pero tengo proyectos publicados y un equipo al que le tocó seguirme el ritmo.',
      contactTitle: '¿Hacemos',
      contactTitleEm: 'algo?',
      contactLead:
        'Busco una pasantía para aprender de un equipo y ayudar en lo que ya sé. También hago proyectos pequeños.',
    },
    work: {
      eyebrow: 'Archivo · 8 proyectos',
      title: 'Hice ocho cosas.',
      titleEm: 'Todas',
      titleAfter: 'funcionan.',
      lead: 'Productos, prototipos y herramientas. Los tres primeros tienen caso de estudio. Los demás, demo o código.',
      filterAll: 'Todos',
      filterProduct: 'Producto',
      filterAI: 'IA',
      filterTools: 'Herramientas',
      filterBasics: 'Fundamentos',
      caseStudy: 'Caso de estudio',
      visit: 'Ver demo',
      code: 'Código',
      private: 'Repo privado',
      count: 'proyectos',
    },
    case: {
      back: 'Volver a proyectos',
      role: 'Rol',
      year: 'Año',
      stack: 'Stack',
      status: 'Estado',
      demo: 'Abrir demo',
      repo: 'Ver código',
      privateNote: 'El repo es privado porque tiene datos de estudiantes.',
      next: 'Siguiente proyecto',
      gallery: 'Capturas',
    },
    about: {
      eyebrow: 'Sobre mí',
      title: 'Soy Rodrigo.',
      titleEm: 'Hago cosas que funcionan.',
      lead: 'Estudiante y desarrollador. Siempre ando preguntando para qué sirve algo, hasta que la respuesta es concreta.',
      photoCaption: 'Rodrigo Linares · Lourdes, La Libertad',
      story: [
        'Empecé a programar en ¡Supérate! Hilasal, el programa de becas que tomé además del bachillerato. Ahí daban inglés e informática. Lo que me enganchó no fue la sintaxis: fue ver que una página podía resolver algo que a alguien se le complicaba.',
        'Desde entonces hice <strong>Asentli</strong>, para apartar el dinero de la comida antes de que se lo coma el mes; <strong>Toeicito</strong>, una web gratis para que mis compañeros estudien el TOEIC sin comprar libros; y <strong>AbleUp</strong>, una idea para que personas con discapacidad encuentren trabajos que sí puedan hacer.',
        'Trabajo con React, Supabase y APIs de IA. Me interesa que se pueda usar de verdad: con lector de pantalla, con teclado, en un celular barato y con pocos datos.',
        'Uso IA para escribir código, no me da miedo. Pero las decisiones, el diseño y las pruebas las hago yo. Aprendo a fuerza, pregunto cuando no sé y creo que prefiero entregar algo que funcione antes que algo bonito que no sirve.',
        'Estoy en bachillerato en el Complejo Educativo Soldado Oscar Antonio Ortiz Reyes y me gradúo en 2027. También estudio en ¡Supérate!, así que la hago doble. Busco una pasantía donde aprender de un equipo. Después quiero estudiar ingeniería o ciencias de la computación y seguir haciendo proyectos desde El Salvador, para acá y para afuera.',
      ],
      principlesTitle: 'Cómo trabajo',
      principles: [
        {
          title: 'Primero que funcione',
          body: 'Si no resuelve nada, es una maqueta. Veo el flujo real primero y le pulo después.',
        },
        {
          title: 'Que se pueda usar de verdad',
          body: 'Teclado, lector de pantalla, contraste y 320 px de ancho. Si falla ahí, no sirve.',
        },
        {
          title: 'Los datos se citan',
          body: 'En AbleUp cada cifra tiene su fuente y los supuestos van marcados. Prefiero decir «no lo sé» antes que inventar.',
        },
        {
          title: 'La IA es una herramienta',
          body: 'La uso para ir más rápido. Las decisiones, el diseño y las pruebas las hago yo.',
        },
      ],
      timelineTitle: 'Hasta ahora',
      timeline: [
        {
          year: '2026',
          title: 'Toeicito v1.0',
          body: '730 preguntas, tutor con IA y panel de administración. Ya está publicada y la usan estudiantes.',
        },
        {
          year: '2026',
          title: 'Asentli',
          body: 'Lideré el desarrollo, la landing bilingüe y el prototipo WebXR de la compra semanal.',
        },
        {
          year: '2026',
          title: 'AbleUp',
          body: 'Hice el estudio de viabilidad, el plan de piloto a 90 días y la landing accesible.',
        },
        {
          year: '2026',
          title: 'FOUNDY',
          body: 'Prototipo en realidad virtual de una calle salvadoreña con tres puestos que cambian.',
        },
        {
          year: 'Ahora',
          title: 'Bachillerato y ¡Supérate!',
          body: 'Bachillerato en el Complejo Educativo Soldado Oscar Antonio Ortiz Reyes. Además, inglés, informática y valores en ¡Supérate! Hilasal. Jornada doble, graduación en 2027.',
        },
      ],
      nowTitle: 'Ahora',
      now: [
        { label: 'Estudiando', body: 'Bachillerato en el Complejo Educativo Soldado Oscar Antonio Ortiz Reyes y ¡Supérate! Hilasal. Jornada doble, graduación en 2027.' },
        {
          label: 'Buscando',
          body: 'Una pasantía donde aprender de un equipo y ayudar en frontend, datos o IA.',
        },
        {
          label: 'Construyendo',
          body: 'Este portfolio, Murph y las demos que les faltaban a varios proyectos.',
        },
      ],
      contactTitle: 'Hablemos',
      contactLead:
        'Si tenés una pasantía, un proyecto pequeño o una pregunta sobre alguno de los proyectos, escribime.',
    },
    cv: {
      eyebrow: 'Currículum',
      title: 'Rodrigo Linares',
      role: 'Estudiante, desarrollador web y programador',
      profileTitle: 'Perfil',
      profile:
        'Estudiante de bachillerato en el Complejo Educativo Soldado Oscar Antonio Ortiz Reyes y desarrollador web. Además curso ¡Supérate! Hilasal, un programa de becas con inglés, informática y valores, así que ando en jornada doble. Hago productos completos: diseño, frontend, base de datos e integración con IA. Busco una pasantía para aprender de un equipo y ayudar en frontend, datos o inteligencia artificial.',
      educationTitle: 'Educación',
      experienceTitle: 'Experiencia en proyectos',
      skillsTitle: 'Habilidades',
      languagesTitle: 'Idiomas',
      availabilityTitle: 'Disponibilidad',
      availability: 'Pasantías en empresas · remoto o híbrido en El Salvador.',
      contactTitle: 'Contacto',
      download: 'Descargar PDF',
      downloadEn: 'Download PDF',
      print: 'Imprimir',
      back: 'Volver al portfolio',
      note: 'Este CV sale del mismo contenido del portfolio. La versión en inglés está en la página en inglés.',
    },
    footer: {
      built: 'Diseñado y hecho por Rodrigo Linares',
      rights: 'Todos los derechos reservados',
      top: 'Volver arriba',
    },
    common: {
      inProgress: 'En curso',
      published: 'Publicado',
      prototype: 'Prototipo',
      live: 'En vivo',
      privateRepo: 'Privado',
    },
  },
  en: {
    nav: {
      work: 'Work',
      about: 'About',
      cv: 'CV',
      contact: 'Let’s talk',
      home: 'Home',
    },
    meta: {
      home: {
        title: 'Rodrigo Linares · Student and web developer',
        description:
          'Portfolio of Rodrigo Linares, a student and web developer from El Salvador. Projects with React, Supabase, Python, and AI.',
      },
      work: {
        title: 'Work · Rodrigo Linares',
        description:
          'Eight projects: products, AI, WebXR, and tools. Toeicito, Asentli, and AbleUp have case studies.',
      },
      about: {
        title: 'About · Rodrigo Linares',
        description:
          'Rodrigo Linares, a student and web developer in Lourdes, La Libertad. His story, how he works, and his plans.',
      },
      cv: {
        title: 'CV · Rodrigo Linares',
        description: 'Résumé of Rodrigo Linares: education, projects, skills, and languages.',
      },
    },
    hero: {
      eyebrow: 'Student · Web developer · El Salvador',
      titles: [
        { title: 'If it doesn’t compile,', titleEm: 'I’m not done.' },
        { title: 'My stack is', titleEm: 'coffee, console and Ctrl+Z.' },
        { title: 'I throw code at it', titleEm: 'until it works.' },
        { title: 'I learn the hard way', titleEm: 'with the console open.' },
        { title: 'Two school shifts,', titleEm: 'and I debug the third.' },
        { title: 'My office is', titleEm: 'a government laptop.' },
      ],
      lead: 'I’m in high school at Complejo Educativo Soldado Oscar Antonio Ortiz Reyes, and I also study at ¡Supérate! Hilasal, so it’s a double schedule. I make whole pages and apps: what you see, what happens behind it, and AI when it’s needed. I test them on a cheap phone, since that’s what my classmates use.',
      ctaWork: 'See projects',
      ctaAbout: 'About me',
      status: 'Available for internships',
      location: 'Lourdes, La Libertad',
      portraitName: 'Rodrigo Linares',
      portraitMeta: 'El Salvador · 2026',
    },
    home: {
      workEyebrow: 'First up',
      workTitle: 'Three projects,',
      workTitleEm: 'three problems.',
      workLead:
        'Toeicito, Asentli, and AbleUp. I saw all three problems up close: the exam that costs money, food that doesn’t stretch, and jobs that don’t show up for the people who need them.',
      allProjects: 'See all 8 projects',
      archiveEyebrow: 'Also',
      archiveTitle: 'Other stuff',
      archiveTitleEm: 'I made.',
      archiveLead: 'Prototypes, tools, and exercises. All have code, a demo, or both.',
      stackEyebrow: 'Tools',
      stackTitle: 'What I',
      stackTitleEm: 'use.',
      stackLead: 'I pick the tool the problem needs. These are the ones I use most.',
      cvEyebrow: 'Résumé',
      cvTitle: 'What I’ve',
      cvTitleEm: 'done.',
      cvLead:
        'I haven’t worked at a company yet. But I have projects online and a team that had to keep up with me.',
      contactTitle: 'Want to build',
      contactTitleEm: 'something?',
      contactLead:
        'I’m looking for an internship where I can learn from a team and help with what I already know. I also take small projects.',
    },
    work: {
      eyebrow: 'Archive · 8 projects',
      title: 'I made eight things.',
      titleEm: 'They all',
      titleAfter: 'work.',
      lead: 'Products, prototypes, and tools. The first three have case studies. The rest have a demo or code.',
      filterAll: 'All',
      filterProduct: 'Product',
      filterAI: 'AI',
      filterTools: 'Tools',
      filterBasics: 'Fundamentals',
      caseStudy: 'Case study',
      visit: 'View demo',
      code: 'Code',
      private: 'Private repo',
      count: 'projects',
    },
    case: {
      back: 'Back to projects',
      role: 'Role',
      year: 'Year',
      stack: 'Stack',
      status: 'Status',
      demo: 'Open demo',
      repo: 'View code',
      privateNote: 'The repo is private because it has student data.',
      next: 'Next project',
      gallery: 'Screenshots',
    },
    about: {
      eyebrow: 'About',
      title: 'I’m Rodrigo.',
      titleEm: 'I make things that work.',
      lead: 'Student and developer. I keep asking what something is for until I get a straight answer.',
      photoCaption: 'Rodrigo Linares · Lourdes, La Libertad',
      story: [
        'I started programming at ¡Supérate! Hilasal, the scholarship program I take on top of high school. We had English and computing classes. What hooked me wasn’t the syntax: it was seeing that a web page could fix something someone struggled with.',
        'Since then I’ve made <strong>Asentli</strong>, to set aside food money before the rest of the month eats it; <strong>Toeicito</strong>, a free site so my classmates can study for the TOEIC without buying books; and <strong>AbleUp</strong>, an idea to help people with disabilities find jobs they can actually do.',
        'I work with React, Supabase, and AI APIs. I care that things are usable for real: screen reader, keyboard, a cheap phone, and limited data.',
        'I use AI to write code, and I’m not scared of it. But the decisions, the design, and the testing are mine. I learned by doing, I ask when I don’t know, and I’d rather ship something that works than something that only looks good.',
        'I’m in high school at Complejo Educativo Soldado Oscar Antonio Ortiz Reyes and I graduate in 2027. I also study at ¡Supérate!, so I’m doing two schedules at once. I’m looking for an internship where I can learn from a team. After that I want to study engineering or computer science and keep building projects from El Salvador, for people here and abroad.',
      ],
      principlesTitle: 'How I work',
      principles: [
        {
          title: 'Make it work first',
          body: 'If it doesn’t solve anything, it’s a mockup. I look at the real flow first and polish later.',
        },
        {
          title: 'Make it usable for real',
          body: 'Keyboard, screen reader, contrast, and 320 px wide. If it breaks there, it isn’t done.',
        },
        {
          title: 'Cite your data',
          body: 'In AbleUp every figure has a source and the assumptions are marked. I’d rather say “I don’t know” than invent.',
        },
        {
          title: 'AI is a tool',
          body: 'I use it to go faster. The decisions, the design, and the testing are mine.',
        },
      ],
      timelineTitle: 'So far',
      timeline: [
        {
          year: '2026',
          title: 'Toeicito v1.0',
          body: '730 questions, an AI tutor, and an admin panel. It’s published and students use it.',
        },
        {
          year: '2026',
          title: 'Asentli',
          body: 'I led development, the bilingual landing page, and the WebXR weekly-shopping prototype.',
        },
        {
          year: '2026',
          title: 'AbleUp',
          body: 'I did the viability study, the 90-day pilot plan, and the accessible landing page.',
        },
        {
          year: '2026',
          title: 'FOUNDY',
          body: 'A VR prototype of a Salvadoran street with three businesses that change.',
        },
        {
          year: 'Now',
          title: 'High school + ¡Supérate!',
          body: 'High school at Complejo Educativo Soldado Oscar Antonio Ortiz Reyes, plus English, computing, and values at ¡Supérate! Hilasal. Two schedules, graduating in 2027.',
        },
      ],
      nowTitle: 'Now',
      now: [
        { label: 'Studying', body: 'High school at Complejo Educativo Soldado Oscar Antonio Ortiz Reyes and ¡Supérate! Hilasal. Two schedules, graduating in 2027.' },
        {
          label: 'Looking for',
          body: 'An internship where I can learn from a team and help with frontend, data, or AI.',
        },
        {
          label: 'Building',
          body: 'This portfolio, Murph, and the demos some projects were missing.',
        },
      ],
      contactTitle: 'Let’s talk',
      contactLead:
        'If you have an internship, a small project, or a question about one of the projects, write to me.',
    },
    cv: {
      eyebrow: 'Résumé',
      title: 'Rodrigo Linares',
      role: 'Student, web developer and programmer',
      profileTitle: 'Profile',
      profile:
        'High school student at Complejo Educativo Soldado Oscar Antonio Ortiz Reyes and web developer. I also take ¡Supérate! Hilasal, a scholarship program with English, computing, and values, so I’m on a double schedule. I build complete products: design, frontend, database, and AI integration. I’m looking for an internship to learn from a team and help in frontend, data, or artificial intelligence.',
      educationTitle: 'Education',
      experienceTitle: 'Project experience',
      skillsTitle: 'Skills',
      languagesTitle: 'Languages',
      availabilityTitle: 'Availability',
      availability: 'Company internships · remote or hybrid in El Salvador.',
      contactTitle: 'Contact',
      download: 'Download PDF',
      downloadEn: 'Download PDF',
      print: 'Print',
      back: 'Back to portfolio',
      note: 'This résumé comes from the same content as the portfolio. The Spanish version is on the Spanish page.',
    },
    footer: {
      built: 'Designed and made by Rodrigo Linares',
      rights: 'All rights reserved',
      top: 'Back to top',
    },
    common: {
      inProgress: 'In progress',
      published: 'Published',
      prototype: 'Prototype',
      live: 'Live',
      privateRepo: 'Private',
    },
  },
} as const;
