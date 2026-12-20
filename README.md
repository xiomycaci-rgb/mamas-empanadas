# Mama's Empanadas — landing

Sitio estático (HTML + CSS + JS), sin build. Vaasankatu 11, Kallio, Helsinki.

## Subir a GitHub + Vercel
1. Descomprime el zip y sube **el contenido** de la carpeta `mamas-empanadas` (que `index.html` quede en la raíz del repo).
2. En Vercel: Import Project → framework **Other**, sin build command y sin output directory.

## Qué editar
- Textos EN/FI: objeto `I18N` en `js/main.js`.
- Colores: variables en `:root` de `css/styles.css`.
- Hero «El muro abierto»: sin cartel ni listones; el texto y las empanadas flotan sobre la pared real. Apertura (2.4 s): la misma pared real del Hero en penumbra (`brightness(.16) contrast(1.15)`) con un `<svg>` de neón vectorial centrado: «Mama's» (trazado del logotipo oficial), su línea curva y «EMPANADAS & WINE». 0.0 s tubo apagado en gris vidrio `rgba(255,255,255,.15)`; 0.15–1.2 s luz roja `#FF2E22` con núcleo `#FFA8A3` recorriendo el tubo (`stroke-dashoffset`) de izquierda a derecha; 1.15–1.7 s se enciende «EMPANADAS & WINE» con micro-parpadeo de 0.06 s y aparece el sello `Vaasankatu 11 · Kallio, Helsinki`. De 1.7 a 2.4 s el neón y Skip se desvanecen (`opacity` 1→0, 0.7 s `ease-in-out`) mientras la pared pasa de penumbra a su naranja iluminado, se enciende la lámpara, aparece el header y las 3 empanadas entran juntas. `INTRO` (`js/main.js`) fija `--t-lit` (1.7 s). Botón «Skip →» abajo a la derecha, `?reel=1` la salta y la tecla R la repite. A la derecha, plato a tinta con 3 empanadas que flotan al pasar el cursor. Header fijo con fondo crema sólido desde el primer scroll (logo | 4 enlaces centrados | EN\|FI). Todo está en el bloque `HERO` de `css/styles.css` (`wallOn`, `lampDrop`, `pop`, `seal`…). Modo grabación: añade `?reel=1` a la URL para verlo ya encendido; pulsa **R** para repetir el encendido. Respeta `prefers-reduced-motion`.
- Imágenes: `assets/` (logo.png, empanadas .png). El logo del navbar es `assets/logo.png`.
- Teléfono y dirección: `index.html` (busca `358451594995` y `Vaasankatu`).
