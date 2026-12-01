Archivos estáticos del portfolio.

- shots/      Capturas de cada proyecto (2880x1800, Chrome headless a 1440x900 @2x).
              Se referencian desde el campo `image` de cada proyecto en src/data.ts.
              Si un proyecto no tiene `image`, se muestra un panel con degradado,
              nombre y tecnologías.
- demos/      Demos servidos desde el propio portfolio (ej: agente-golden.html).
- Silkscreen-Regular.woff2, favicon.svg

Fuente serif de acento: si se agrega /public/PPMondwest-Regular.woff2 el sitio la
usa (ver src/index.css); mientras tanto cae a Georgia.
