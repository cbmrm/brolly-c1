# Brolly

Web personal para preparar el examen C1 Advanced: https://carlosbernalmateo-cmd.github.io/brolly-c1/

- Es una web estática, sin servidor y sin compilar. El progreso se guarda en cada navegador, con nombres que empiezan por `brolly-c1-`.
- La clave de Gemini es opcional. La pone cada persona en su perfil y no sale de su navegador, salvo hacia Google.
- No está hecha ni avalada por Cambridge University Press & Assessment. Los ejercicios son originales. Las puntuaciones son orientativas.

## Pruebas

- `npm test` revisa el contenido, las claves y la corrección.
- `python3 -m http.server 8123` y `node tests/app.e2e.cjs` y los demás `tests/*.e2e.cjs` recorren la app en un iPhone y un ordenador simulados (necesita Playwright; `D=pc` o `D=movil` elige uno).

## Contenido

Los identificadores empiezan por `p-`, `s-` y `q-` (práctica) o `m1-` y `m2-` (simulacros completos). El progreso guardado los usa: no los cambies ni los reutilices, y en `content/bank.js` añade frases solo al final de cada lista.

Al cambiar cualquier archivo, sube el número de `V` en `sw.js`. Si añades audios, actualiza `js/files.js` con `node tools/guiones.mjs --lista`.

Las reglas y las recetas para ampliar la app están en [CLAUDE.md](CLAUDE.md).

## Tu propia copia

Haz un fork, y en Settings > Pages elige Deploy from a branch, `main`, `/ (root)`. Tendrá otra dirección, así que el progreso no pasa solo: en la app antigua, Perfil > Guardar copia, y en la nueva, Perfil > Recuperar copia.

## Licencias de terceros

- Letra Figtree: SIL Open Font License (`fonts/OFL.txt`).
- Voces sintéticas: Kokoro (Apache 2.0) y Piper con las voces VCTK y Alba (datos CC BY 4.0).
