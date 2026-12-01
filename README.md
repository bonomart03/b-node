# B-Node — Estudio de desarrollo de software

Portfolio de **B-Node**, el estudio de desarrollo de software de Bono Martínez: sistemas de gestión, e-commerce, apps móviles e IA aplicada, a medida y listos para producción.

**🌐 En vivo:** https://b-node-seven.vercel.app

![B-Node](public/shots/la-vieja-estacion.png)

## Proyectos

| Proyecto | Qué es | Stack | Links |
|---|---|---|---|
| La Vieja Estación | Pedidos online, cocina (KDS) y cadetería con despacho just-in-time | Next.js, Prisma, PostgreSQL, PWA | [demo](https://la-vieja-estacion-nine.vercel.app) · [código](https://github.com/bonomart03/servicio-cadeteria) |
| Carta AR | Carta digital con platos en 3D y realidad aumentada | Next.js, 3D / AR | [demo](https://carta-ar-next.vercel.app) · [código](https://github.com/bonomart03/carta-menu-ar) |
| Scraper de leads | Prospección: Maps → score → mockup → mensaje con LLM | Python, LLM, SQLite | [código](https://github.com/bonomart03/scraper-leads) |
| Agente IA | Agente con herramientas, memoria y API | Python, FastAPI, LangGraph | [código](https://github.com/bonomart03/agente-ia) |
| Tech House | Landing e-commerce inmersiva de iPhones | HTML, Tailwind, Anime.js | [demo](https://tech-house-pi.vercel.app) · [código](https://github.com/bonomart03/tech-house) |
| Estudio Rojas & Asociados | Landing de estudio jurídico | HTML, CSS, JS | [demo](https://estudio-rojas.vercel.app/) · [código](https://github.com/bonomart03/estudio-rojas) |
| Taller Tohan | Gestión de taller de motos (PWA) | React, Express, Prisma, PostgreSQL | [demo](https://sistema-tohan.vercel.app/login) · [código](https://github.com/bonomart03/tohan-motorcycle-workshop-manager) |
| Tosqui Motos | Gestión de taller con roles Admin/Mecánico | React, Express, Prisma, PostgreSQL | [demo](https://frontend-bono-s-projects2.vercel.app/login) · [código](https://github.com/bonomart03/tosqui-motos) |
| Dr. LabOne | Gestión multimedia full-stack | React, Spring Boot, MySQL, Docker | [demo](https://dr-labone-dashboard.vercel.app) · [código](https://github.com/bonomart03/dr-labone-dashboard) |
| Domun | E-commerce B2C + panel de revendedores | HTML, CSS, JS | [demo](https://tupper-web.vercel.app) · [código](https://github.com/bonomart03/tupper-web) |
| Tohan Imports | E-commerce con panel de inventario | Flask, SQLAlchemy | [demo](https://tohanimports.pythonanywhere.com/) · [código](https://github.com/bonomart03/Tohan-Imports) |
| Agente Golden | Recepcionista virtual con IA para barbería | IA, HTML, JS | [demo](https://b-node-seven.vercel.app/demos/agente-golden.html) · [código](https://github.com/bonomart03/agente-golden-demo) |

## Stack del sitio

Vite · React 18 · TypeScript · Tailwind CSS 4 · lucide-react — desplegado en Vercel.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc + vite build → dist/
```

Todo el contenido (textos, servicios, destacados y proyectos) vive en [`src/data.ts`](src/data.ts): para sumar un proyecto basta con agregar un objeto al array `projects` y su captura en `public/shots/`.

## Contacto

[WhatsApp](https://wa.me/5491151129329) · [LinkedIn](https://www.linkedin.com/in/bono-martinez-8b638227a/) · [GitHub](https://github.com/bonomart03)
