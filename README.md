# Mama's Empanadas — landing

Sitio estático (HTML + CSS + JS), sin build. Vaasankatu 11, Kallio, Helsinki.

## Subir a GitHub + Vercel
1. Descomprime el zip y sube **el contenido** de la carpeta `mamas-empanadas` (que `index.html` quede en la raíz del repo).
2. En Vercel: Import Project → framework **Other**, sin build command y sin output directory.

## Qué editar
- Textos EN/FI: objeto `I18N` en `js/main.js`.
- Colores: variables en `:root` de `css/styles.css`.
- Hero «El muro abierto»: sin cartel ni listones; el texto y las empanadas flotan sobre la pared real. Apertura en 2 actos (1.8 s): 0.0–0.95 papel crema con el repulgue dibujándose y el sello «Kallio · Handmade every day» (bloque `.intro`); 0.95–1.8 el papel sube, revela el muro en penumbra (`brightness(.55)`), a 1.1 cae el foco con rebote y a 1.5 hace clic de luz y aparece el Hero. Todo está en el bloque `HERO` de `css/styles.css` (`wallOn`, `lampDrop`, `pop`, `seal`…). Modo grabación: añade `?reel=1` a la URL para verlo ya encendido; pulsa **R** para repetir el encendido. Respeta `prefers-reduced-motion`.
- Imágenes: `assets/` (logo.png, empanadas .png). El logo del navbar es `assets/logo.png`.
- Teléfono y dirección: `index.html` (busca `358451594995` y `Vaasankatu`).
