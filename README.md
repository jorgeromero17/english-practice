# English Practice — EduCourse

Cuestionario interactivo para repasar el curso de inglés de EduCourse, organizado por semanas y temas. Publicado en [english.jeromero.dev](https://english.jeromero.dev).

- **Semana 1:** números, lugares, puntuación y deletreo.
- **Semana 2:** días, meses, pronombres, futuro con *will*, Wh- questions, daily routine, artículos y transition words.
- **Semana 3:** estaciones y clima, preposiciones (in, on, at), frutas, vegetales, transition words, see / look / watch y say / tell.
- **Semana 4:** verbo *to be*, *going to*, Wh- questions con *going to*, singulares y plurales y vocabulario de Navidad.
- **Semana 5:** fechas y números ordinales, transition words y profesiones.
- **Semana 6:** emociones, simple present y la third person rule.

El progreso (rachas y temas dominados) se guarda en el navegador y, con sesión de Google, en Firebase.

## Stack

[Astro](https://astro.build) + TypeScript, [Tailwind CSS](https://tailwindcss.com) y [Basecoat](https://basecoatui.com) (componentes con estilo shadcn/ui sin React). Firebase Auth + Firestore para el progreso.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # revisa tipos, valida el banco de preguntas y genera dist/
```

## Estructura

```
src/
  data/
    weeks.ts          semanas y temas
    bank/weekN.ts     preguntas de cada semana
    types.ts          tipos (Question, Week)
    validate.ts       validación del banco (corre en el build)
  lib/                lógica: calificación, progreso, voz, Firebase, helpers del DOM
  views/              pantallas: home, topics, question, summary + components
  scripts/app.ts      arranque y navegación
  components/         componentes Astro (header, barra de sesión, footer)
  pages/index.astro   la página
public/CNAME          dominio de GitHub Pages
```

## Agregar preguntas

Edita `src/data/bank/weekN.ts`. Para una semana nueva, crea el archivo, agrégalo en `src/data/bank/index.ts` y define sus temas en `src/data/weeks.ts`. Si una pregunta tiene un tema inexistente o una opción correcta que no está en `opts`, el build falla y no se publica.

## Despliegue

Cada push a `main` compila y publica con GitHub Actions (`.github/workflows/deploy.yml`).
