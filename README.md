# Pasapalabra

Juego del rosco de Pasapalabra para navegador, pensado para jugar en familia en un mismo dispositivo. Sin backend: todo se ejecuta en el navegador y los datos se guardan en él.

## Características

- Rosco de 25 letras con palabras de cuatro perfiles más un fondo común. El perfil de cada jugador sale de su fecha de nacimiento, con la edad que tenga el día de la partida: niños (0–13), adolescentes (14–22), jóvenes (23–38) y adultos (39 en adelante). Cada jugador usa su propio perfil, así que pueden jugar a la vez un niño y un adulto. Los jugadores creados antes de pedir la fecha conservan su perfil hasta que se les indique.
- El perfil de jóvenes tiene 1000 palabras propias (40 por letra), a las que se suman las que otros perfiles comparten con él. Si en alguna letra tuviera menos de 5 propias, esa letra se completa con las de adultos.
- Cada rosco lleva siempre un 25 % de argot y cultura pop (6 de 25).
- Contador de uso por palabra: al terminar una partida se suma un uso a cada palabra que llegó a mostrarse (con el reloj en marcha). Al generar roscos se priorizan las menos usadas, de modo que el banco rota antes de repetir. El contador vive en el navegador (IndexedDB), no en los JSON del banco, así que cada navegador y cada dirección llevan su propia cuenta.
- De 1 a 4 jugadores por turnos, cada uno con su reloj. Acertar mantiene el turno; fallar o pasar lo cede.
- Pausa de preparación al empezar cada turno: el reloj no corre y no se ve la definición hasta pulsar Empezar.
- Foto del jugador dentro del aro durante su turno, o la cámara en directo (opcional).
- Jugadores, partidas y estadísticas guardados en el navegador (IndexedDB): partidas, victorias, precisión y acierto por letra.
- Deshacer el último veredicto.
- Pausa: detiene el reloj del turno; durante la pausa se oculta la definición y no se puede puntuar. Se pausa y se reanuda desde la pantalla (botón o tecla P) o desde el móvil del presentador.

## Presentador con el móvil

Opción de los ajustes de partida, desactivada por defecto (con ella apagada todo funciona como siempre y no se carga ninguna librería de conexión). La pantalla compartida muestra el rosco a los jugadores; un móvil hace de presentador: lee la definición, ve la solución y valida con una botonera de solo iconos fija en un lateral (a la derecha en horizontal, abajo en vertical, para llegar con el pulgar sin desplazarse): Correcto, Incorrecto, Pasapalabra, Pausa, Empezar turno y Deshacer. Rendirse queda dentro de la página, más lejos, para no pulsarlo sin querer.

1. Marca «Usar un móvil como presentador» al preparar la partida: aparece un QR y un código.
2. Escanea el QR con el móvil (abre `#/presentador/CÓDIGO`). Quedan emparejados.
3. La partida va siempre en modo manual. Mientras el móvil esté conectado, la pantalla oculta la definición (opcional) y la solución; si se desconecta, la definición vuelve a verse y la partida sigue con los controles de siempre.

Desde el móvil también se puede poner o cambiar la foto de cada jugador, con la cámara o desde la galería: antes de empezar, en la lista de jugadores; con la partida empezada, tocando su avatar en el marcador (no mientras corre el reloj). La foto se reduce en el móvil, se ve al momento en la pantalla y queda guardada en ella con el jugador. Si la conexión se corta al abrir la cámara, se envía al reconectar.

La pantalla es la que manda: lleva el motor y el reloj, así que no hay que sincronizar relojes. El móvil recibe el estado cada segundo, reconecta solo si se corta y mantiene la pantalla encendida si el navegador lo permite. Una orden repetida por la red no puntúa dos veces.

La conexión usa WebRTC con PeerJS: el servicio público de PeerJS solo hace de intermediario para el primer saludo y los datos van directos entre los dos dispositivos, normalmente por la red local. Pueden fallar redes que aíslan los dispositivos entre sí (típicas de wifis de invitados). Se puede usar un servidor de saludo propio con `VITE_PEER_HOST`, `VITE_PEER_PORT`, `VITE_PEER_PATH` y `VITE_PEER_SECURE`.

El QR apunta a la dirección desde la que se abrió la pantalla: en local (`localhost`) el móvil no podría abrirla, así que hay que abrir la pantalla con la IP del equipo (por ejemplo `npm run dev -- --host` y `http://192.168.x.x:5173`) o usar la web publicada.

## Modos de respuesta

- **Manual** (por defecto): se responde en voz alta y alguien valida.
- **Escribiendo**: el jugador teclea la palabra y el juego la comprueba, ignorando tildes y mayúsculas y tolerando erratas en palabras largas.

### Atajos de teclado (modo manual)

| Tecla | Acción |
|---|---|
| Mayús izquierda | Incorrecto |
| Mayús derecha | Correcto |
| Espacio | Pasapalabra |
| Intro (mantenida) | Ver la solución |
| Retroceso | Deshacer |
| P | Pausar o reanudar |

En la pausa de preparación, Intro o Espacio empiezan el turno.

## Desarrollo

Requiere Node.js.

```bash
npm install
npm run dev            # servidor de desarrollo en http://localhost:5173
npm test               # tests (Vitest)
npm run build          # genera dist/
npm run validate-bank  # valida el banco de palabras
```

## Versión

La versión aparece debajo del título «Pasapalabra», en la cabecera (no durante la partida). Sale de `version` en `package.json` y se sube (1.2 → 1.3) en cada cambio que se publica. Si pone «local», no es la web publicada; al pasar el ratón por encima en la web se ve el commit desplegado.

## Publicar en GitHub Pages

Cada push a `main` ejecuta `.github/workflows/deploy.yml`, que pasa los tests, construye la web y la publica en `https://fmedelv.github.io/pasapalabra/`.

Configuración única, en GitHub (*Settings* del repositorio): *Pages → Build and deployment → Source*: **GitHub Actions**.

El build usa `BASE_PATH=/pasapalabra/`; en local no hace falta, porque por defecto es `/`.

## Ejecutarlo en otro equipo

`npm run build` genera `dist/`, una web estática. No funciona abriendo `index.html` con doble clic: hay que servirla por HTTP (por ejemplo `npx serve dist`) o alojarla en un servicio de hosting estático. La cámara solo funciona con HTTPS o en `localhost`.

## Estructura

```
src/core/      motor del juego en TypeScript puro: generador de roscos, reductor de turnos, comprobación de respuestas
src/data/      banco de palabras (JSON por perfil) y validación
src/storage/   persistencia (IndexedDB), estadísticas
src/app/       estado de la aplicación y ajustes
src/views/     pantallas
src/components/ aro, avatar y medios del jugador
scripts/       migración y validación del banco de palabras
```

El motor es un reductor puro (`reduce(estado, acción)`) con acciones serializables y reloj basado en marcas de tiempo, de modo que se pueda reutilizar en un modo online.

## Banco de palabras

Cada palabra pertenece a un perfil (`kids`, `teens`, `young`, `adults` o `all`) y puede declarar en `also` otros perfiles para los que también es apta: se comparte solo si alguien de esa edad la conocería o la reconocería sin esfuerzo (clásicos que siguen vivos, cultura de su época, vocabulario ya estudiado). Lo propio de una edad (jerga juvenil reciente, recuerdos de los 80, preescolar) y el contenido para adultos no baja a menores. Las decisiones están en `scripts/also-lists.ts` y se aplican con `npm run apply-also [-- --dry] [-- --report <ruta.md>]` (idempotente; no añade una palabra si el perfil de destino ya la tiene). Al generar roscos, la reserva de un perfil junta sus palabras, las comunes y las que le comparten, sin repetir ninguna.

`src/data/words/{all,kids,teens,young,adults}.json`. Cada entrada tiene letra, posición (`starts_with` o `contains`), palabra, definición, perfil y si es argot/cultura pop. `npm run add-words -- <ruta.md> [--dry]` añade palabras nuevas desde una tabla markdown: asigna ids nuevos, omite (y lista) las que ya existen y valida el resultado; con `--dry` solo simula. `npm run validate-bank` comprueba el esquema, las posiciones de letra, los duplicados y la cobertura de las 25 letras por perfil.
