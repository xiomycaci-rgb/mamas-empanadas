# Mama's Empanadas — landing

Sitio estático (HTML + CSS + JS), sin build. Vaasankatu 11, Kallio, Helsinki.

## Subir a GitHub + Vercel
1. Descomprime el zip y sube **el contenido** de la carpeta `mamas-empanadas` (que `index.html` quede en la raíz del repo).
2. En Vercel: Import Project → framework **Other**, sin build command y sin output directory.

## Qué editar
- Textos EN/FI: objeto `I18N` en `js/main.js`.
- Colores: variables en `:root` de `css/styles.css`.
- Hero «La pared de Mama»: recortes reales de la fotografía en `assets/hero/` (pared, foco, listones, clips, propietario). La pared naranja se ve desde 0.0 s en penumbra (`brightness(.55)`); el foco parpadea 0.0–1.4 s (keyframes `wallOn`, `glowIn`, `partOn`, `bulbOn`, `haloOn`) y a 1.1 s baja el cartel (`bannerIn` + `unroll`). Todo está en el bloque `HERO` de `css/styles.css`; respeta `prefers-reduced-motion`.
- Imágenes: `assets/` (logo.png, empanadas .png). El logo del navbar es `assets/logo.png`.
- Teléfono y dirección: `index.html` (busca `358451594995` y `Vaasankatu`).
