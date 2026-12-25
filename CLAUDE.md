# Brolly: guía para seguir trabajando en la app

App web para preparar el C1 Advanced con explicaciones en español. La usa una persona con nivel B2, en iPhone, unos 20 minutos al día. Se publica sola con GitHub Pages desde `main` (carpeta raíz) a los pocos minutos de cada push.

## Reglas que no se rompen

1. **El progreso guardado no se pierde.** Vive en `localStorage` (`brolly-c1-…`) y depende de los ids.
   - No cambies ni reutilices ids. No reordenes ni borres frases en `content/bank.js` ni en `content/guides.js`: añade al final de cada lista.
   - Si `DB.s` (en `js/core.js`) necesita un dato nuevo, añádelo a `VACIO` con un valor por defecto.
2. **Ninguna clave en el código.** La de Gemini la pone cada persona en su perfil y se queda en su navegador. Este repositorio es público: tampoco datos personales.
3. **Todo lo que se guarda empieza por `brolly-c1-`**: localStorage y cachés.
4. **Contenido original.** No copies exámenes oficiales ni libros. No uses el logo de Cambridge ni des a entender que la app es oficial.
5. **Una sola respuesta correcta.** En cada opción incorrecta, piensa si alguien podría defenderla. Si se puede, cámbiala.
6. **Puntuaciones orientativas**, nunca oficiales.
7. Ejercicios en inglés; explicaciones (`x`) e interfaz en español sencillo, sin tecnicismos.

## Al terminar cualquier cambio

1. Sube el número de `V` en `sw.js` (`brolly-c1-app-N`). Si no, quien ya usa la app seguirá viendo la versión vieja.
2. Si creas un módulo en `js/` o `content/`, añádelo a `CORE` en `sw.js`.
3. `npm test` (solo Node, sin instalar nada).
4. Si tocas pantallas: `npm i --no-save playwright && npx playwright install chromium`, `python3 -m http.server 8123` y `node tests/pantallas.e2e.cjs`. Los otros `tests/*.e2e.cjs` recorren la sesión, los simulacros, el Speaking y el uso sin conexión.
5. Di qué has probado de verdad y qué no. Un iPhone simulado no es un iPhone.

## Dónde está cada cosa

| Qué | Archivo |
| --- | --- |
| Reading y Use of English | `content/reading-practice.js`, `reading-2.js` (simulacros: `reading-mock*.js`) |
| Listening: guion, voces y preguntas | `content/listening*.js`, audios en `audio/` |
| Writing: tareas, modelos y notas | `content/writing*.js` |
| Speaking: preguntas, dibujos y ejemplos | `content/speaking*.js`, dibujos en `js/pics.js` |
| Frases sueltas | `content/bank.js` |
| Guías cortas | `content/guides.js` |
| Consejos de cada parte | `content/tips.js` |
| Corrección, repaso y elección del plan diario | `js/core.js` (`grade`, `schedule`, `nextPart`) |
| Pasos de la sesión de hoy | `js/home.js` (`today`) |
| Qué ejercicios hay y cuándo se abren | `js/sets.js` |
| Rutas | `js/app.js` |
| Gemini | `js/ai.js` |

## Recetas

**Un ejercicio nuevo de Reading, Use of English o Writing.** Copia la forma de uno de la misma parte y añádelo al final de `content/reading-2.js` o, en Writing, justo antes del comentario del simulacro 2 en `content/writing-2.js`. Id nuevo con otra letra, por ejemplo `n-r2` o `n-w1`. No uses `d` ni `m` más un número al principio: `d` es la prueba inicial y `m1-`, `m2-` son simulacros que salen bloqueados. Aparece solo en Practicar y en el plan diario.

**Frases nuevas.** Al final de la lista que toque en `content/bank.js`. La primera opción es la correcta; la app las baraja.

**Una guía nueva.** Al final de `G` en `content/guides.js`, con al menos tres apartados y cinco frases. El test cuenta 12 guías: actualiza ese número.

**Un Listening o un Speaking nuevo.** Hacen falta audios:
1. Escribe el contenido. En Listening, cada audio lleva `voz` (quién habla con qué voz) y `s` (el guion).
2. `sh tools/voces.sh ~/voces` una vez (unos 600 MB; necesita Python).
3. `node tools/guiones.mjs /tmp/guiones.json` busca los que faltan.
4. `python3 tools/audio.py ~/voces /tmp/guiones.json`
5. `node tools/guiones.mjs --lista` actualiza `js/files.js`.
6. Escúchalos: la voz sintética a veces pronuncia mal nombres y números.

Formato oficial del examen: https://www.cambridgeenglish.org/exams-and-tests/qualifications/advanced/format/

## Sin comprobar todavía

- Uso en un iPhone real.
- Corrección con una clave real de Gemini (solo con respuestas simuladas).
- Audios escuchados por una persona.
- Revisión del inglés por un profesor.
