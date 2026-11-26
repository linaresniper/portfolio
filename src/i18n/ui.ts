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
        title: 'Rodrigo Linares — Estudiante y desarrollador web',
        description:
          'Portfolio de Rodrigo Linares, estudiante y desarrollador web en El Salvador. Productos con React, Supabase, Python e inteligencia artificial.',
      },
      work: {
        title: 'Proyectos — Rodrigo Linares',
        description:
          'Ocho proyectos de producto, IA, WebXR y herramientas. Toeicito, Asentli y AbleUp con caso de estudio.',
      },
      about: {
        title: 'Sobre mí — Rodrigo Linares',
        description:
          'Historia, forma de trabajar y planes de Rodrigo Linares, estudiante y desarrollador web en Lourdes, La Libertad.',
      },
      cv: {
        title: 'CV — Rodrigo Linares',
        description:
          'Currículum de Rodrigo Linares: educación, proyectos, habilidades e idiomas.',
      },
    },
    hero: {
      eyebrow: 'Estudiante · Desarrollador web · El Salvador',
      title: 'Hago software para',
      titleEm: 'problemas que conozco.',
      lead: 'Estudio bachillerato en ¡Supérate! Hilasal. Diseño y construyo productos web completos: interfaz, datos, autenticación e inteligencia artificial. Me importa que funcionen en un celular con datos limitados.',
      ctaWork: 'Ver proyectos',
      ctaAbout: 'Sobre mí',
      status: 'Disponible para pasantías',
      location: 'Lourdes, La Libertad',
      portraitName: 'Rodrigo Linares',
      portraitMeta: 'El Salvador · 2026',
    },
    home: {
      workEyebrow: 'Trabajo seleccionado',
      workTitle: 'Tres productos,',
      workTitleEm: 'tres problemas reales.',
      workLead:
        'Toeicito, Asentli y AbleUp. Cada uno empezó con algo que vi de cerca: un examen caro, la comida que no alcanza, un trabajo que no existe para quien lo necesita.',
      allProjects: 'Ver los 8 proyectos',
      archiveEyebrow: 'También',
      archiveTitle: 'Lo que quedó',
      archiveTitleEm: 'en el camino.',
      archiveLead: 'Prototipos, herramientas y ejercicios. Todo con código, demo o las dos cosas.',
      stackEyebrow: 'Herramientas',
      stackTitle: 'Con qué',
      stackTitleEm: 'trabajo.',
      stackLead: 'Elijo la herramienta por el problema, no al revés. Estas son las que más uso.',
      cvEyebrow: 'Trayectoria',
      cvTitle: 'Lo que he',
      cvTitleEm: 'hecho.',
      cvLead:
        'Todavía no hay empleos formales, pero sí productos publicados, equipos liderados y decisiones tomadas.',
      contactTitle: '¿Construimos',
      contactTitleEm: 'algo?',
      contactLead:
        'Estoy buscando pasantías en empresas donde pueda aprender de un equipo y aportar lo que ya sé. También acepto proyectos pequeños.',
    },
    work: {
      eyebrow: 'Archivo · 8 proyectos',
      title: 'Ocho proyectos,',
      titleEm: 'una obsesión:',
      titleAfter: 'que funcionen.',
      lead: 'Productos, prototipos y herramientas. Los tres primeros tienen caso de estudio; el resto, demo o código.',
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
      privateNote: 'El repositorio es privado para proteger datos de estudiantes.',
      next: 'Siguiente proyecto',
      gallery: 'Capturas',
    },
    about: {
      eyebrow: 'Sobre mí',
      title: 'Soy Rodrigo.',
      titleEm: 'Construyo cosas que funcionan.',
      lead: 'Estudiante, desarrollador y la persona que pregunta «¿y esto para qué sirve?» hasta que la respuesta es concreta.',
      photoCaption: 'Rodrigo Linares · Lourdes, La Libertad',
      story: [
        'Empecé a programar en ¡Supérate! Hilasal, el programa de becas donde además de inglés recibimos formación en informática. Lo que me enganchó no fue la sintaxis: fue darme cuenta de que una página podía resolver algo que a alguien le costaba trabajo.',
        'Desde entonces construí <strong>Asentli</strong>, una app de finanzas familiares para que la comida no compita con la luz; <strong>Toeicito</strong>, una web gratuita para que mis compañeros preparen el TOEIC sin comprar libros; y <strong>AbleUp</strong>, una propuesta para que las personas con discapacidad encuentren trabajos que de verdad puedan desempeñar.',
        'Trabajo con React, Supabase y APIs de IA. Cada vez me interesa más la accesibilidad: que lo que hago funcione con lector de pantalla, con teclado, en un celular de gama baja y con datos limitados.',
        'No me da miedo usar IA para escribir código, pero las decisiones, el diseño y las pruebas son míos. Aprendo rápido, pregunto cuando no sé y prefiero entregar algo que funcione a algo que solo se vea bien.',
        'Estoy en bachillerato, me gradúo en 2027 y busco una pasantía donde pueda aprender de un equipo. Mis planes son estudiar ingeniería o ciencias de la computación y seguir construyendo productos desde El Salvador para gente de aquí y de afuera.',
      ],
      principlesTitle: 'Cómo trabajo',
      principles: [
        {
          title: 'Primero que funcione',
          body: 'Un producto bonito que no resuelve nada es una maqueta. Empiezo por el flujo real y después pulo.',
        },
        {
          title: 'La accesibilidad no es un extra',
          body: 'Teclado, lector de pantalla, contraste y 320 px de ancho. Si no funciona ahí, no funciona.',
        },
        {
          title: 'Los datos se citan',
          body: 'En AbleUp cada cifra tiene fuente y cada supuesto está marcado. Prefiero decir «no lo sé» a inventar.',
        },
        {
          title: 'La IA es una herramienta',
          body: 'La uso para escribir más rápido, pero las decisiones, el diseño y las pruebas son míos.',
        },
      ],
      timelineTitle: 'Hasta ahora',
      timeline: [
        {
          year: '2026',
          title: 'Toeicito v1.0',
          body: '730 preguntas, tutor con IA y panel de administración. Publicada y usada por estudiantes.',
        },
        {
          year: '2026',
          title: 'Asentli',
          body: 'Lideré el desarrollo, la landing bilingüe y el prototipo WebXR de compra semanal.',
        },
        {
          year: '2026',
          title: 'AbleUp',
          body: 'Estudio de viabilidad, plan de piloto a 90 días y landing accesible.',
        },
        {
          year: '2026',
          title: 'FOUNDY',
          body: 'Prototipo de realidad virtual de una calle salvadoreña y tres puestos que cambian.',
        },
        {
          year: 'Ahora',
          title: '¡Supérate! Hilasal',
          body: 'Bachillerato con formación en inglés, informática y valores. Graduación en 2027.',
        },
      ],
      nowTitle: 'Ahora',
      now: [
        { label: 'Estudiando', body: 'Bachillerato en ¡Supérate! Hilasal, con graduación en 2027.' },
        {
          label: 'Buscando',
          body: 'Una pasantía en una empresa donde pueda aprender de un equipo y aportar en frontend, datos o IA.',
        },
        {
          label: 'Construyendo',
          body: 'Este portfolio, Murph y las demos de los proyectos que todavía no estaban publicados.',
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
        'Estudiante de bachillerato en ¡Supérate! Hilasal y desarrollador web. Construyo productos completos, desde el diseño y el frontend hasta la base de datos y la integración con IA. Busco una pasantía para aprender de un equipo y aportar en frontend, datos o inteligencia artificial.',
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
      note: 'Este CV se genera desde el mismo contenido del portfolio. La versión en inglés está disponible en la página en inglés.',
    },
    footer: {
      built: 'Diseñado y construido por Rodrigo Linares',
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
        title: 'Rodrigo Linares — Student and web developer',
        description:
          'Portfolio of Rodrigo Linares, a student and web developer from El Salvador. Products built with React, Supabase, Python, and AI.',
      },
      work: {
        title: 'Work — Rodrigo Linares',
        description:
          'Eight projects across product, AI, WebXR, and tools. Toeicito, Asentli, and AbleUp include case studies.',
      },
      about: {
        title: 'About — Rodrigo Linares',
        description:
          'Story, way of working, and plans of Rodrigo Linares, a student and web developer in Lourdes, La Libertad.',
      },
      cv: {
        title: 'CV — Rodrigo Linares',
        description: 'Résumé of Rodrigo Linares: education, projects, skills, and languages.',
      },
    },
    hero: {
      eyebrow: 'Student · Web developer · El Salvador',
      title: 'I build software for',
      titleEm: 'problems I know.',
      lead: 'I’m a high school student at ¡Supérate! Hilasal. I design and build complete web products: interface, data, authentication, and AI. I care that they work on a phone with limited data.',
      ctaWork: 'See projects',
      ctaAbout: 'About me',
      status: 'Available for internships',
      location: 'Lourdes, La Libertad',
      portraitName: 'Rodrigo Linares',
      portraitMeta: 'El Salvador · 2026',
    },
    home: {
      workEyebrow: 'Selected work',
      workTitle: 'Three products,',
      workTitleEm: 'three real problems.',
      workLead:
        'Toeicito, Asentli, and AbleUp. Each started with something I saw up close: an expensive exam, food that doesn’t stretch, a job that doesn’t exist for the person who needs it.',
      allProjects: 'See all 8 projects',
      archiveEyebrow: 'Also',
      archiveTitle: 'What I built',
      archiveTitleEm: 'along the way.',
      archiveLead: 'Prototypes, tools, and exercises. All with code, a demo, or both.',
      stackEyebrow: 'Tools',
      stackTitle: 'What I',
      stackTitleEm: 'work with.',
      stackLead: 'I choose the tool for the problem, not the other way around. These are the ones I use most.',
      cvEyebrow: 'Track record',
      cvTitle: 'What I’ve',
      cvTitleEm: 'done.',
      cvLead:
        'There are no formal jobs yet, but there are shipped products, teams led, and decisions made.',
      contactTitle: 'Shall we build',
      contactTitleEm: 'something?',
      contactLead:
        'I’m looking for company internships where I can learn from a team and contribute what I already know. I also take small projects.',
    },
    work: {
      eyebrow: 'Archive · 8 projects',
      title: 'Eight projects,',
      titleEm: 'one obsession:',
      titleAfter: 'make them work.',
      lead: 'Products, prototypes, and tools. The first three have case studies; the rest have a demo or code.',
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
      privateNote: 'The repository is private to protect student data.',
      next: 'Next project',
      gallery: 'Screenshots',
    },
    about: {
      eyebrow: 'About',
      title: 'I’m Rodrigo.',
      titleEm: 'I build things that work.',
      lead: 'Student, developer, and the person who asks “what is this for?” until the answer is concrete.',
      photoCaption: 'Rodrigo Linares · Lourdes, La Libertad',
      story: [
        'I started programming at ¡Supérate! Hilasal, a scholarship program where, alongside English, we get training in computing. What hooked me wasn’t the syntax: it was realizing a web page could solve something someone struggled with.',
        'Since then I’ve built <strong>Asentli</strong>, a family finance app so food doesn’t compete with the electricity bill; <strong>Toeicito</strong>, a free site so my classmates can prepare for the TOEIC without buying books; and <strong>AbleUp</strong>, a proposal so people with disabilities can find jobs they can truly do.',
        'I work with React, Supabase, and AI APIs. I’m increasingly interested in accessibility: making what I build work with a screen reader, with a keyboard, on a low-end phone, and with limited data.',
        'I’m not afraid to use AI to write code, but the decisions, the design, and the testing are mine. I learn fast, I ask when I don’t know, and I’d rather ship something that works than something that only looks good.',
        'I’m in high school, graduating in 2027, and looking for an internship where I can learn from a team. My plans are to study engineering or computer science and keep building products from El Salvador for people here and abroad.',
      ],
      principlesTitle: 'How I work',
      principles: [
        {
          title: 'Make it work first',
          body: 'A pretty product that solves nothing is a mockup. I start with the real flow and polish after.',
        },
        {
          title: 'Accessibility isn’t an extra',
          body: 'Keyboard, screen reader, contrast, and 320 px wide. If it doesn’t work there, it doesn’t work.',
        },
        {
          title: 'Cite your data',
          body: 'In AbleUp every figure has a source and every assumption is marked. I’d rather say “I don’t know” than invent.',
        },
        {
          title: 'AI is a tool',
          body: 'I use it to write faster, but the decisions, the design, and the testing are mine.',
        },
      ],
      timelineTitle: 'So far',
      timeline: [
        {
          year: '2026',
          title: 'Toeicito v1.0',
          body: '730 questions, an AI tutor, and an admin panel. Published and used by students.',
        },
        {
          year: '2026',
          title: 'Asentli',
          body: 'Led development, the bilingual landing page, and the WebXR weekly-shopping prototype.',
        },
        {
          year: '2026',
          title: 'AbleUp',
          body: 'Viability study, 90-day pilot plan, and an accessible landing page.',
        },
        {
          year: '2026',
          title: 'FOUNDY',
          body: 'Virtual reality prototype of a Salvadoran street and three businesses that change.',
        },
        {
          year: 'Now',
          title: '¡Supérate! Hilasal',
          body: 'High school with training in English, computing, and values. Class of 2027.',
        },
      ],
      nowTitle: 'Now',
      now: [
        { label: 'Studying', body: 'High school at ¡Supérate! Hilasal, class of 2027.' },
        {
          label: 'Looking for',
          body: 'An internship where I can learn from a team and contribute in frontend, data, or AI.',
        },
        {
          label: 'Building',
          body: 'This portfolio, Murph, and the demos for the projects that weren’t published yet.',
        },
      ],
      contactTitle: 'Let’s talk',
      contactLead:
        'If you have an internship, a small project, or a question about any of the projects, write to me.',
    },
    cv: {
      eyebrow: 'Résumé',
      title: 'Rodrigo Linares',
      role: 'Student, web developer and programmer',
      profileTitle: 'Profile',
      profile:
        'High school student at ¡Supérate! Hilasal and web developer. I build complete products, from design and frontend to database and AI integration. I’m looking for an internship to learn from a team and contribute in frontend, data, or artificial intelligence.',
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
      note: 'This résumé is generated from the same content as the portfolio. The Spanish version is available on the Spanish page.',
    },
    footer: {
      built: 'Designed and built by Rodrigo Linares',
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
