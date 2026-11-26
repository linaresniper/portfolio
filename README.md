# Rodrigo Linares — Portfolio

Portfolio bilingüe (español / inglés) de Rodrigo Linares, estudiante y desarrollador web en El Salvador.
Construido con Astro, diseño editorial oscuro y contenido estático.

**Sitio:** https://rodrigo-linares.vercel.app

## Contenido

- `/` y `/en/` — inicio con trabajo seleccionado, stack y resumen del CV
- `/proyectos` y `/en/projects` — los ocho proyectos, con filtros
- `/proyectos/toeicito`, `/asentli`, `/ableup` — casos de estudio (también en `/en/projects/...`)
- `/sobre-mi` y `/en/about` — historia y forma de trabajo
- `/cv` y `/en/cv` — currículum imprimible, con PDF en `public/`

## Stack

Astro 7 · TypeScript · CSS moderno · Fontsource · Sharp · Playwright para capturas y PDFs.

## Comandos

```bash
npm install
npm run dev      # servidor local
npm run build    # genera dist/
npm run preview  # vista previa del build
npm run shots    # regenera las portadas de los proyectos
npm run cv       # regenera los PDFs del CV (requiere el servidor en :4325)
```

Las imágenes de los proyectos se generan con Playwright desde las demos reales o desde capturas
de los repositorios. Los PDFs del CV se imprimen desde las propias páginas `/cv` y `/en/cv`,
así que el sitio y los PDFs comparten el mismo contenido.

## Enlaces

- GitHub: https://github.com/linaresniper
- LinkedIn: https://www.linkedin.com/in/rodrigo-linares-3a25b1452
- Email: rodrigolinares674@gmail.com
