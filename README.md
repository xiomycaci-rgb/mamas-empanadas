# Mama's Empanadas — landing

Sitio estático (HTML + CSS + JS), sin build. Vaasankatu 11, Kallio, Helsinki.

## Subir a GitHub + Vercel
1. Descomprime el zip y sube **el contenido** de la carpeta `mamas-empanadas` (que `index.html` quede en la raíz del repo).
2. En Vercel: Import Project → framework **Other**, sin build command y sin output directory.

## Qué editar
- Textos EN/FI: objeto `I18N` en `js/main.js`.
- Colores: variables en `:root` de `css/styles.css`.
- Hero «El muro abierto» (en pantallas verticales el letrero de la intro se encuadra completo, centrado y con la foto fundida arriba y abajo): sin cartel ni listones; el texto y las empanadas flotan sobre la pared real. Apertura (2.4 s): fotografía real del escaparate (`assets/hero/neon.jpg`) sobre fondo `#0d0605` desde 0.0 s: base apagada (`brightness(.28) grayscale(.4)`) + la foto original encima, con una máscara vertical suave que enciende primero «Mama's» (0.1–0.7 s) y luego «EMPANADAS & WINE» (0.65–1.1 s) chisporroteando con `opacity`, y un sello en crema `Vaasankatu 11 · Kallio, Helsinki`; el botón Skip se oculta a 1.65 s; de 1.7 a 2.4 s se disuelve (`opacity` 1→0, `scale` 1→1.06) sobre el Hero. Los tiempos están en `INTRO` (`js/main.js`) y fijan `--t-lit`, el instante en que se enciende el Hero. Botón «Skip →» abajo a la derecha, `?reel=1` la salta y la tecla R la repite. Encendido (2.0–2.8 s, justo al desvanecerse el papel crema): pared en penumbra `brightness(.65)` → luz plena y foco encendido suave, sin destellos. A la derecha, plato a tinta con 3 empanadas que flotan al pasar el cursor. Header fijo con fondo crema sólido desde el primer scroll (logo | 4 enlaces centrados | EN\|FI). Todo está en el bloque `HERO` de `css/styles.css` (`wallOn`, `lampDrop`, `pop`, `seal`…). Modo grabación: añade `?reel=1` a la URL para verlo ya encendido; pulsa **R** para repetir el encendido. Respeta `prefers-reduced-motion`.
- Imágenes: `assets/` (logo.png, empanadas .png). El logo del navbar es `assets/logo.png`.
- Teléfono y dirección: `index.html` (busca `358451594995` y `Vaasankatu`).
