# CRY Studio

Sitio web oficial de **CRY Studio** — Edición de video profesional en Bolivia (`DaVinci Resolve Studio`).

## Estructura del proyecto

```text
CRY Studio/
├── index.html                  # Página principal
├── vercel.json                 # Configuración de caché y seguridad en Vercel
├── assets/
│   └── brand/
│       └── favicon.svg         # Isotipo oficial C_R_Y™
├── src/
│   ├── app.js                  # Catálogo de videos, marcas, planes y buscador
│   └── styles.css              # Sistema visual y responsive
└── media/
    ├── videos/
    │   ├── hd/                 # Videos maestros (1080×1920 .mp4) para visor grande y pantalla completa
    │   └── lite/               # Versiones ligeras (-lite.mp4) para tarjetas del carrusel y fondos
    ├── imagenes/
    │   ├── portadas/           # Portadas en alta resolución (.jpg)
    │   └── miniaturas/         # Miniaturas ligeras (-sm.jpg) para tarjetas y buscador
    └── logos/                  # Logotipos de marcas clientes (.png)
```

## Cómo agregar o actualizar contenido

1. **Nuevo video:** guarda el archivo HD en `media/videos/hd/`, su versión ligera en `media/videos/lite/`, y sus imágenes en `media/imagenes/portadas/` y `media/imagenes/miniaturas/`. Luego regístralo en `VIDEOS` dentro de `src/app.js`.
2. **Nuevo logo de marca:** guarda el PNG en `media/logos/` y agrégalo al arreglo `BRANDS` en `src/app.js`.
3. **Publicar cambios:** haz commit y push a GitHub (`groonksync/cry-studio`) o ejecuta `npx vercel --prod`.
