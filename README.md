<div align="center">

# ⚔️ LUDO SOLDIERS

### Ludo con minas ocultas, en línea y en tiempo real para 2 a 4 jugadores

Crea una sala, comparte el código de 4 letras y juega desde el celular, la tablet, la laptop o la TV.

![HTML5 Canvas](https://img.shields.io/badge/HTML5-Canvas_2D-ff7eb6?style=for-the-badge&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-ffd166?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-WebSocket-3ddc84?style=for-the-badge&logo=node.js&logoColor=white)
![Multijugador](https://img.shields.io/badge/Multijugador-2--4_jugadores-a77bff?style=for-the-badge)
![Responsive](https://img.shields.io/badge/Responsive-📱_💻_📺-22d3ee?style=for-the-badge)

<p align="center">
  <a href="https://ludo-soldiers.onrender.com/"><b>🎮 Jugar ahora</b></a> &nbsp;·&nbsp;
  <a href="#caracteristicas">✨ Características</a> &nbsp;·&nbsp;
  <a href="#como-se-juega">📖 Cómo se juega</a> &nbsp;·&nbsp;
  <a href="#instalacion-local">🚀 Instalación</a> &nbsp;·&nbsp;
  <a href="#despliegue">☁️ Despliegue</a>
</p>

<img src="docs/partida-escritorio.png" alt="Partida de Ludo Soldiers en escritorio" width="860">

</div>

---

<a id="caracteristicas"></a>

## ✨ Características

| | |
|---|---|
| 🌐 **Salas en línea** | Crea una sala con un código de 4 letras y tus amigos entran desde su propio dispositivo. |
| 👥 **2, 3 o 4 jugadores** | Todos juegan en la misma partida, cada uno con 4 soldados y turnos respetados. |
| 💣 **Minas secretas** | Cada jugador coloca 10 minas en el recorrido de otro, y solo él las ve. |
| 🧭 **Ruta casilla por casilla** | En cada paso eliges el carril **A** o **B** de forma independiente. |
| 🎬 **Todo animado** | Los soldados caminan, saltan y explotan con efectos de partículas, onda expansiva y temblor de pantalla. |
| 🔊 **Sonido sin archivos** | Pasos, dado, mecha, explosión y victoria generados con Web Audio. |
| 😀 **Reacciones** | Emojis con sonido (risa, burla, tristeza…) o escribe **tu propia frase** y elige su sonido. |
| 💬 **Chat de la sala** | Con selector de emojis y aviso sonoro. |
| 🎨 **Personalízate** | 8 colores y 8 estilos de pieza: soldado, peón, robot, gato, zorro, rana, unicornio y alien. |
| 📱 **Responsivo** | Celular, tablet, laptop, PC y TV, en vertical y horizontal, con zoom y arrastre del mapa. |

<a id="capturas"></a>

## 📸 Capturas

<div align="center">

| Menú | Partida en celular | Reacciones y chat |
|:---:|:---:|:---:|
| <img src="docs/menu-celular.png" width="230"> | <img src="docs/partida-celular.png" width="230"> | <img src="docs/reacciones-chat.png" width="330"> |

</div>

<a id="como-se-juega"></a>

## 🎮 Cómo se juega

### Objetivo
Llevar tus **4 soldados** hasta la **base enemiga** (la última casilla del recorrido 🏁) o ser el **único jugador que conserva soldados**.

### 1️⃣ Colocación de minas (todos a la vez)
- Cada jugador toca el mapa y pone **10 minas secretas** en el recorrido de otro jugador.
- No se puede minar la salida ni la llegada, ni las **dos rutas (A y B) de una misma casilla**.
- Quién mina a quién depende de cuántos jugadores haya:

| Jugadores | Quién mina a quién |
|:---:|---|
| 2 | J1 ↔ J2 |
| 3 | J1 → J2 → J3 → J1 |
| 4 | J1 ↔ J2 y J3 ↔ J4 |

### 2️⃣ Turnos
1. Lanza el dado 🎲.
2. Con un **6** sacas un soldado de la base y **tiras otra vez**.
3. Si no tienes ningún soldado que mover, pierdes el turno.
4. Elige un soldado y **traza su ruta**: en cada casilla toca **A** o **B** (o arrastra el soldado por las casillas doradas). Al elegir el último paso, el soldado camina.

### 3️⃣ Minas
- Si pisas una mina, el soldado **explota** 💥 y va al campamento médico.
- Esa casilla queda **bloqueada ✖**: ningún otro soldado puede pasar por ahí, así que tendrás que usar el otro carril.
- Cada casilla tiene como máximo una mina, así que siempre queda un carril libre.
- Si pierdes tus 4 soldados quedas eliminado, pero puedes seguir mirando y chateando.

### 🕹️ Controles

| Acción | Celular / tablet | PC |
|---|---|---|
| Elegir soldado | Tocarlo (o arrastrarlo) | Clic (o arrastrar) |
| Elegir carril de cada paso | Tocar A o B | Clic en A o B |
| Acercar / alejar el mapa | Pellizcar o botones ＋ － | Rueda del mouse o botones ＋ － |
| Moverse por el mapa | Arrastrar con un dedo | Arrastrar con el mouse |
| Ver todo el mapa | Botón ⤢ | Botón ⤢ |
| Reacciones | Botón 😀 | Botón 😀 |

<a id="instalacion-local"></a>

## 🚀 Instalación local

Necesitas [Node.js](https://nodejs.org) instalado.

```bash
git clone https://github.com/TU-USUARIO/ludo-soldiers.git
cd ludo-soldiers
npm install
npm start
```

Abre **http://localhost:3000** en el navegador, crea una sala y comparte el código.

> En Windows también puedes hacer doble clic en `install.bat` y luego en `start.bat`.

**Jugar con amigos desde tu PC**
- En la misma red WiFi: que abran `http://IP-DE-TU-PC:3000`.
- Por internet: ejecuta `ngrok http 3000` y comparte el enlace que te da.

<a id="despliegue"></a>

## ☁️ Despliegue en Render.com

1. Sube este repositorio a GitHub (con `server.js`, `package.json` y la carpeta `public` en la raíz).
2. En [render.com](https://render.com) elige **New → Web Service** y conecta tu repositorio.
3. Configura:

| Campo | Valor |
|---|---|
| Runtime | `Node` |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Instance Type | `Free` |

4. Pulsa **Deploy Web Service**. Te dará un enlace como `https://ludo-soldiers.onrender.com`.

> ⏱️ En el plan gratis el servicio se duerme tras 15 minutos sin tráfico y la primera visita puede tardar cerca de 1 minuto. Mientras haya una partida en curso se mantiene despierto.

<a id="estructura"></a>

## 🗂️ Estructura del proyecto

```
ludo-soldiers/
├── server.js          # Servidor de salas (HTTP + WebSocket)
├── package.json
├── install.bat / start.bat     # Atajos para Windows
├── install.sh / start.sh       # Atajos para Mac/Linux
├── public/
│   └── index.html     # Todo el juego: interfaz, canvas, sonido y lógica
└── docs/              # Capturas del README
```

<a id="por-dentro"></a>

## 🧠 Cómo funciona por dentro

- **Servidor mínimo:** `server.js` solo crea salas, reparte códigos y **retransmite mensajes** entre los jugadores. No guarda partidas ni usuarios.
- **Anfitrión autoritativo:** el jugador que crea la sala ejecuta las reglas, valida cada jugada y envía el estado a los demás. Las minas viven solo en el anfitrión, así que los otros jugadores nunca reciben dónde están.
- **Cliente:** HTML, CSS y JavaScript sin frameworks. El mapa se dibuja en un `<canvas>` con cámara (zoom y arrastre), animaciones y partículas. Los sonidos se sintetizan con Web Audio.
- **Seguridad básica:** los nombres y mensajes se limpian y se escapan antes de mostrarse, y hay pausas entre mensajes y reacciones para evitar spam.

> ⚠️ Como el anfitrión tiene las minas en su navegador, un anfitrión con conocimientos técnicos podría verlas. Está pensado para jugar entre amigos.

## 🛣️ Ideas a futuro

- [ ] Reconectarse si se cae la conexión
- [ ] Salas con contraseña
- [ ] Ranking y estadísticas
- [ ] Más mapas y modos de juego
- [ ] Reglas configurables (cantidad de minas, soldados por jugador)

## 👨‍💻 Autor

Hecho con 💜 por **Jeesson** · MindSpark S.A.C.

---

<div align="center">

⭐ Si te gustó el juego, deja una estrella al repositorio.

</div>
