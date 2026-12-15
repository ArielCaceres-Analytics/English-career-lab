# English Career Lab

Aplicación web progresiva (PWA) para aprender inglés desde nivel básico hasta B1, orientada a conseguir trabajo como **Data Analyst en empresas de EE.UU.** desde Perú. Interfaz en español, contenido en inglés, sin cuentas, sin suscripciones y sin APIs de pago. Todo el progreso se guarda en tu dispositivo.

**App publicada:** https://arielcaceres-analytics.github.io/English-career-lab/

## Cómo está organizada

Igual que la web «Dominio de Datos»: **módulos → temas**, avanzas por dominio y no por días, y ningún módulo bloquea a otro.

- **Inicio:** «Continuar donde lo dejaste», sesión de hoy, una tarjeta por módulo con su % y el siguiente tema, confirmaciones pendientes y «Lo que más te cuesta».
- **Módulo:** su sílabo y la lista de temas numerados con avance, estado y ejercicios por nivel.
- **Tema:** Aprende (por qué importa, fichas de teoría, ejemplo resuelto) · Practica (Guiados, Práctica, Retos, con pista 1, pista 2 y solución; Practicar más) · Demuestra (prueba de dominio de 10 preguntas sin pistas, 8 para aprobar, y confirmación de 4 preguntas después de dominar otro tema).
- **Estados:** Pendiente → En práctica → Dominado · por confirmar → Dominio confirmado.
- **Mis errores** agrupados por tema y **Progreso** con la tabla de todos los temas.

Hay dos recorridos:

- **General English** (el principal, el que mide tu nivel): Grammar (33 temas: 15 A1, 9 A2 y 9 B1), Vocabulary (35: 17 A1, 10 A2 y 8 B1), Listening (8), Speaking (8) y Reading & Writing (6), todo de la vida diaria.
- **Professional English** (la especialización, con barra de avance propia): Workplace English (3 temas de vocabulario de oficina, trabajo y empleo), Work Communication (11 temas de Listening, Speaking y Reading & Writing en situaciones de trabajo) y Data Analyst English (15, de A1 a B1: incluye pedir acceso a datos, explicar tu proceso, explicar un error o retraso, negociar plazos y presentar tu portafolio).

**Ruta de aprendizaje** (`#/ruta`, `src/content/route.ts`): 6 unidades A1, 5 A2 y 5 B1 que enlazan temas que ya existen (gramática, palabras y habilidades de una misma situación). Es una recomendación encima de los módulos: no bloquea nada y el avance de una unidad es el de sus temas. «Sesión de hoy» sugiere el siguiente tema de la unidad en la que vas; cada tema muestra un aviso suave si conviene dominar antes algún tema de Grammar (`requires`). Cada unidad tiene una evaluación de 20 preguntas y hay un simulacro por nivel (A1 en `#/ruta/simulacro`, A2 en `#/ruta/simulacro/a2`, B1 en `#/ruta/simulacro/b1`) de 40 preguntas (gramática 16, vocabulario 10, audio 8, lectura 6) que dice si estás preparado para el nivel siguiente *en esta plataforma* (70 % en total y 60 % en cada habilidad), nunca un nivel oficial. Professional English tiene su propio simulacro de 40 preguntas (`#/ruta/simulacro/pro`), aparte del nivel general.

El orden de los temas de cada módulo está en `TOPIC_ORDER` (`src/lib/course.ts`); el número de tema sale de ese orden y los ids nunca cambian, porque el progreso guardado depende de ellos. Ningún tema contiene material de un nivel más alto que el suyo (lo verifica `tests/course.test.ts`). Listening, Speaking y Reading & Writing agrupan por situación los 81 diálogos, 33 role-plays, 34 lecturas y 25 escrituras (`src/content/skillsCourse.ts`); cada tema enlaza a ese material completo en los Labs. Fuera de Grammar, los ejercicios y la prueba se generan desde el contenido de cada tema (`src/lib/generate.ts`): comprensión con audio o con el texto a la vista, escuchar y completar, dictado, ordenar oraciones y elegir o escribir la respuesta modelo.

## Contenido

| Parte | Contenido |
|---|---|
| Prueba diagnóstica | 60 preguntas de inglés general (20 gramática, 15 vocabulario, 15 escucha, 10 lectura) de A1 a B2 + 5 tareas de habla sin puntaje. Recomienda en qué unidad de la Ruta empezar (de A1-1 a B1-5) |
| Grammar | 33 temas (15 A1, 9 A2 y 9 B1) con ejemplos de la vida diaria, fichas, ejemplo resuelto y prueba de dominio (12 preguntas por tema) + 40 ejercicios por tema = 1,320, con 5 tipos: elegir, completar, ordenar, transformar y corregir. Explicación en español de cada error |
| Vocabulary Trainer | ~1,470 palabras generales + 165 términos de Data Analyst, con audio, ejemplo y repetición espaciada (SM-2) |
| Listening Lab | 81 diálogos con 2 voces, velocidad ajustable, transcripción ocultable, preguntas, dictado y shadowing |
| Reading Lab | 34 lecturas graduadas (5 preguntas cada una), la mayoría de la vida diaria |
| Speaking Practice | 33 role-plays guiados con grabación y transcripción del navegador |
| Writing Lab | 25 tareas (mensajes, correos, standup, describir gráficos) con corrección verificable por reglas |
| Entrevista | 20 preguntas con respuesta modelo A2 y B1 y consejo |
| Data Analyst English | 131 frases del día + términos de SQL, Excel, Power BI y KPIs |
| Repaso de errores | Cada respuesta incorrecta en los ejercicios de cualquier tema (también Vocabulary, Speaking y Professional English) vuelve al día siguiente y se repite con intervalos crecientes hasta acertarla 3 veces seguidas |
| Progreso | Minutos reales, racha, temas dominados, % por habilidad, dictado, vocabulario dominado, errores frecuentes, pruebas de dominio |
| Respaldo | Exportar / importar el progreso en JSON (sirve para pasar el avance de la laptop al iPhone) |

El contenido cubre de A1 a B1; el formato es texto simple en `src/content/`.

## Diseño y datos personales

- Paleta azul marino + coral, con colores propios por habilidad (listening, speaking, reading, writing, gramática, vocabulario, Data Analyst). Tema **Auto / Claro / Oscuro** desde el botón de la barra superior.
- Títulos en inglés con subtítulo en español, para acostumbrarte al idioma sin perderte.
- Tu nombre, foto y LinkedIn se configuran en `src/profile.ts` (la foto va en `public/`). Se muestran en la barra superior y en **Sobre mí**.

## Instalar en el iPhone o la laptop

- **iPhone (Safari):** abre el enlace → botón Compartir → **Agregar a pantalla de inicio**.
- **Laptop (Chrome o Edge):** abre el enlace → icono de instalar en la barra de direcciones → **Instalar**.

Después de la primera visita funciona sin internet. El progreso de cada dispositivo es independiente: usa **Ajustes → Exportar progreso** y luego **Importar** en el otro dispositivo.

## Ejecutar localmente

Requisitos: Node.js 20 o superior.

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # valida contenido y lógica (vitest)
npm run build      # genera dist/ (PWA)
npm run preview    # sirve dist/ en http://localhost:4173
```

## Publicación

Cada push a `main` ejecuta `.github/workflows/deploy.yml`: corre las pruebas, compila y publica en GitHub Pages. La primera vez, en el repositorio ve a **Settings → Pages → Source: GitHub Actions**.

## Cómo se calculan los números (sin indicadores ficticios)

- **Minutos:** se suman en intervalos de 10 s solo si la app está visible y hubo interacción en los últimos 2 minutos.
- **Racha:** días seguidos con 20+ minutos o una lección completada.
- **Gramática, escucha, lectura:** % de respuestas validadas automáticamente.
- **Vocabulario:** en tarjetas te autocalificas (estilo Anki); en mini-tests se valida automáticamente. Una palabra está **dominada** cuando su intervalo llega a 21 días.
- **Dictado:** % de palabras correctas en tus últimas 20 frases.
- **Speaking:** turnos practicados. Si el navegador transcribe tu voz, se muestra el % de palabras del modelo que reconoció. **No es una evaluación de pronunciación.**
- **Escritura:** aprueba si cumple longitud, elementos pedidos y no tiene ninguno de los errores frecuentes revisados.
- **Diagnóstico:** alcanzas un nivel si aciertas ≥ 60% de sus preguntas y alcanzaste los anteriores. **No equivale a una certificación oficial**; como referencia externa gratuita puedes usar EF SET.

## Audio

Se usan las capacidades gratuitas del navegador: Speech Synthesis (voz), Speech Recognition (transcripción, Chrome y Safari) y MediaRecorder (grabarte). Si alguna no está disponible, la app lo indica y ofrece alternativas (transcripción visible, comparar con el modelo).

## Arquitectura

- React + TypeScript + Vite, `vite-plugin-pwa` (service worker y manifest), IndexedDB con `idb`.
- `src/content/` — contenido en formato texto compacto (ver `src/lib/parse.ts`).
- `src/lib/` — validación de respuestas, SRS, plan, estadísticas, corrección de escritura, audio, base de datos.
- `src/views/` — pantallas; `src/components/` — ejercicios, repaso, escucha, speaking y escritura.
- `tests/` — pruebas de contenido (cantidades, formato, que cada texto modelo apruebe su corrección) y de lógica.
