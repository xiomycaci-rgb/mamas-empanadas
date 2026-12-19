# Mama's Empanadas — landing

Sitio estático (HTML + CSS + JS), sin build. Vaasankatu 11, Kallio, Helsinki.

## Subir a GitHub + Vercel
1. Descomprime el zip y sube **el contenido** de la carpeta `mamas-empanadas` (que `index.html` quede en la raíz del repo).
2. En Vercel: Import Project → framework **Other**, sin build command y sin output directory.

## Qué editar
- Textos EN/FI: objeto `I18N` en `js/main.js`.
- Colores: variables en `:root` de `css/styles.css`.
- Hero «El muro abierto»: sin cartel ni listones; el texto y las empanadas flotan sobre la pared real. Apertura (1.85 s): 0.0–0.9 el logo real (`assets/logo-nav.png`) se escribe de izquierda a derecha sobre papel crema; 0.75–1.35 asoma Urito con su bocadillo y gira una empanada real; 1.35–1.85 el telón sube y revela el muro en penumbra; a 1.25 cae el foco y a 1.6 hace clic de luz y aparece el Hero (bloque `.intro`). Todo está en el bloque `HERO` de `css/styles.css` (`wallOn`, `lampDrop`, `pop`, `seal`…). Modo grabación: añade `?reel=1` a la URL para verlo ya encendido; pulsa **R** para repetir el encendido. Respeta `prefers-reduced-motion`.
- Imágenes: `assets/` (logo.png, empanadas .png). El logo del navbar es `assets/logo.png`.
- Teléfono y dirección: `index.html` (busca `358451594995` y `Vaasankatu`).
