<div align="center">

<img src="public/favicon.svg" width="72" alt="SMR" />

# Sergio M. Rodríguez · Desarrollo web

**Tu página web, calibrada como una máquina.**

Sitio para presentar mis proyectos y ofrecer desarrollo web a medida
a negocios, profesionales y emprendedores.

<br />

[![Astro](https://img.shields.io/badge/Astro-7.5-0d0f0e?style=for-the-badge&logo=astro&logoColor=d4ff3a)](https://astro.build)
[![Node](https://img.shields.io/badge/Node.js-22+-0d0f0e?style=for-the-badge&logo=nodedotjs&logoColor=d4ff3a)](https://nodejs.org)
[![Cloudflare Pages](https://img.shields.io/badge/Cloudflare-Workers-0d0f0e?style=for-the-badge&logo=cloudflareworkers&logoColor=d4ff3a)](https://workers.cloudflare.com)

[**Ver el sitio →**](https://smr-dev.com.ar)

</div>

---

## Sobre el proyecto

Empecé como técnico en informática, con diez años de soporte a comercios, estudios
jurídicos, fábricas y empresas de San Luis, y después pasé casi dieciocho años en la
industria. Hoy me dedico al desarrollo web: este sitio muestra trabajos terminados, con
enlace a la página funcionando, y lleva directo al contacto por WhatsApp o email.

| Sección | Qué muestra |
| --- | --- |
| **Portada** | Propuesta de valor sobre un terreno 3D animado y acceso directo a WhatsApp |
| **Proyectos** | Trabajos terminados, con enlace al sitio en línea |
| **Servicios** | Web personal · Web administrable · Sistema a medida |
| **Proceso** | Relevamiento → Diseño → Desarrollo → Lanzamiento |
| **Sobre mí** | Quién soy y cómo trabajo con cada cliente |
| **Preguntas** | Las dudas más comunes antes de arrancar |
| **Contacto** | WhatsApp y email, más un botón flotante de WhatsApp |

## Tecnología

- **Astro**: sitio estático, carga muy rápida y casi nada de JavaScript.
- **CSS propio**: sin frameworks. Tipografías Archivo y JetBrains Mono, alojadas en el sitio.
- **Canvas 2D**: el terreno 3D de la portada se dibuja sin librerías externas.
- **Accesibilidad**: respeta la opción de "reducir movimiento" del sistema.

## Cómo correrlo en tu PC

Hace falta **Node.js 22.23.4 o más nuevo**.

```bash
npm install      # instala las dependencias (solo la primera vez)
npm run dev      # abre el sitio en http://localhost:4321
npm run build    # genera la versión final en la carpeta dist/
```

## Dónde se edita cada cosa

```
src/
├─ config.ts            → nombre, WhatsApp, email y dominio
├─ data/proyectos.ts    → proyectos que se muestran
├─ data/contenido.ts    → textos del proceso, tarjetas de Sobre mí y cinta
└─ components/          → una sección por archivo (Hero, Servicios, Contacto…)
public/
└─ proyectos/           → capturas de los proyectos
```

## Publicación

El sitio se publica solo en **Cloudflare Workers** cada vez que se sube un cambio a la rama `main`.
La configuración está en `wrangler.jsonc`, que publica la carpeta `dist/` como sitio estático.

| Ajuste | Valor |
| --- | --- |
| Comando de build | `npm run build` |
| Comando de deploy | `npx wrangler deploy` |
| Carpeta publicada | `dist` |

--- | --- |
| Framework | Astro |
| Comando de build | `npm run build` |
| Carpeta de salida | `dist` |
| Variable de entorno | `NODE_VERSION` = `22.23.4` |

---

<div align="center">

**¿Querés una página así para tu negocio?**

[WhatsApp](https://wa.me/5492657620824) · [it.sergiorodriguez@gmail.com](mailto:it.sergiorodriguez@gmail.com)

<sub>Diseñado y desarrollado por Sergio M. Rodríguez · Villa Mercedes, San Luis</sub>

</div>
