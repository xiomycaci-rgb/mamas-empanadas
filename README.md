# Mama's Empanadas — landing

Sitio estático (HTML + CSS + JS), sin build. Vaasankatu 11, Kallio, Helsinki.

## Subir a GitHub + Vercel
1. Descomprime el zip y sube **el contenido** de la carpeta `mamas-empanadas` (que `index.html` quede en la raíz del repo).
2. En Vercel: Import Project → framework **Other**, sin build command y sin output directory.

## Qué editar
- Textos EN/FI: objeto `I18N` en `js/main.js`.
- Colores: variables en `:root` de `css/styles.css`.
- Hero «El muro abierto»: sin cartel ni listones; el texto y las empanadas flotan sobre la pared real. Apertura (3.0 s): fondo `#140705` desde 0.0 s sobre la pared real del Hero en penumbra. El logotipo oficial (`assets/logo-nav.png`) se usa como máscara CSS: tubo apagado `rgba(255,255,255,.16)` desde 0.0 s; 0.2–1.4 s máscara diagonal de izquierda a derecha que lo llena de neón rojo `#FF2E22` con núcleo `#FFA8A3`; 1.4–1.7 s micro-parpadeo y sello `Vaasankatu 11 · Kallio, Helsinki`. 1.7–2.1 s neón y Skip se desvanecen y queda la pared en penumbra cálida (`brightness(.42)`); 2.1–3.0 s se enciende la lámpara y la pared sube a `brightness(1)`, revelando H1, botones y las 3 empanadas juntas. Nota: las máscaras CSS con imagen requieren servir el sitio por http(s) (Vercel/GitHub), no abrir `index.html` con file://. `INTRO` (`js/main.js`) fija `--t-lit` (2.1 s). Botón «Skip →», `?reel=1` la salta y la tecla R la repite. A la derecha, plato a tinta con 3 empanadas que flotan al pasar el cursor. Header fijo con fondo crema sólido desde el primer scroll (logo | 4 enlaces centrados | EN\|FI). Todo está en el bloque `HERO` de `css/styles.css` (`wallOn`, `lampDrop`, `pop`, `seal`…). Modo grabación: añade `?reel=1` a la URL para verlo ya encendido; pulsa **R** para repetir el encendido. Respeta `prefers-reduced-motion`.
- Imágenes: `assets/` (logo.png, empanadas .png). El logo del navbar es `assets/logo.png`.
- Teléfono y dirección: `index.html` (busca `358451594995` y `Vaasankatu`).

## Pizarra de vinos (`#local`)
Recreación de la pizarra VINOS del local sobre la misma pared naranja (HTML/CSS/JS, sin imágenes nuevas): filtros en tiza, carta con precios en €, nota de maridaje al pasar el cursor o tocar un vino (textos en `I18N`, claves `pair.*` y `vinos.*`) e invitación «Step into the orange room on Vaasankatu». El cartel de bambú se despliega al llegar con scroll (solo si `scrollY > 150` y el borde superior del cartel entra en el 70 % de la ventana; sin temporizadores, despliegue de 1.1 s). Las máscaras/tipografías `Amatic SC` y `Caveat` se cargan desde Google Fonts.

## Historia (`#story`)
«The story behind Mama's» como página de cuaderno de recetas: fondo papel crema `#FDEFD6` con textura, borde superior limpio, retrato (`assets/hero/owner.png`) como postal con marco blanco, inclinación -3deg y washi tape rojo, y 4 globos orgánicos blancos con trazo `#E8372B`, anchos e inclinaciones distintos. Al llegar con scroll (`IntersectionObserver`, `threshold: .25`) la postal rebota y cada globo aparece con rebote y se escribe (typewriter, 0.8 s) uno tras otro. Textos provisionales en `I18N` (`story.b1`–`story.b4`, EN/FI). Respeta `prefers-reduced-motion`.

## Cierre: Visit us in Kallio + footer
`#visit` (sobre la misma pared naranja, dentro de `.order-run`, tarjeta de papel crema con borde rojo `#E8372B` y 24px de radio): a la izquierda dirección, horarios, contacto y botones (Google Maps + Instagram); a la derecha mapa de Google Maps embebido de Vaasankatu 11 con filtro cálido (`.visit-map-frame iframe` en `css/styles.css`) y etiqueta flotante. Footer en madera oscura `#1A0E08` con logo en crema (máscara de `assets/logo-nav.png`), enlaces rápidos, selector EN|FI (usa los mismos `data-lang` que la cabecera) y datos de contacto. Textos EN/FI en `I18N` (`visit.*` y `foot.*`). Los horarios llevan espacios no separables para que no se corten a mitad de rango.

## Ask Urito (asistente flotante)
`js/urito-chat.js` + bloque «Ask Urito» al final de `css/styles.css`. Botón abajo a la derecha con `assets/hero/owner.png` como avatar circular (borde terracota); en FI se llama «Kysy Uritolta». Saludo, 4 botones rápidos (recomendar empanadas, maridaje, cajas y catering, horarios y reserva) y respuestas guiadas por palabras clave (EN/FI/ES) con los datos reales: empanadas y formas, postres, vinos desde 6 €, cajas 33 € / 66 €, catering, dirección y horarios. Los botones «Build my box / Plan my catering / Book a table» usan `data-open-tab` de `js/orders.js` para bajar a la pestaña correspondiente. Sin servidor: para respuestas libres con IA haría falta un backend.
