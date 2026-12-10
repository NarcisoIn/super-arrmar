# Súper Arrmar — Página Web Informativa

> Sitio web informativo y publicitario para **Súper Arrmar**, tienda de abarrotes ubicada en Barrio Grande, Pinotepa de Don Luis / Pinotepa Nacional, Oaxaca, México.

[![Astro](https://img.shields.io/badge/Astro-5C2D91?logo=astro\&logoColor=white)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss\&logoColor=white)](https://tailwindcss.com/)
[![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?logo=netlify\&logoColor=white)](https://www.netlify.com/)
[![GitHub](https://img.shields.io/badge/Repositorio-GitHub-181717?logo=github\&logoColor=white)](https://github.com/)

## Descripción

**Súper Arrmar** es un proyecto web desarrollado para una tienda de abarrotes con más de 20 años de trayectoria (desde 2006) en la región de Pinotepa.

El sitio tiene como objetivo funcionar como un medio **informativo, publicitario y de contacto directo con los clientes**. La plataforma permite presentar información sobre el negocio, mostrar productos y promociones, además de facilitar la comunicación mediante WhatsApp.

El proyecto **no incluye carrito de compras, procesamiento de pagos ni comercio electrónico**. Las consultas y encargos se realizan directamente con el negocio a través de WhatsApp.

Este desarrollo forma parte de un proyecto académico de la carrera de **Ingeniería en Sistemas Computacionales**, correspondiente al **7.º semestre** de la materia **Gestión de Proyectos de Software** en el **Instituto Tecnológico de Pinotepa**.

---

## Características principales

### Inicio

Página principal enfocada en presentar la identidad del negocio, sus principales productos, promociones y accesos rápidos a las diferentes secciones del sitio.

### Historia del negocio

Sección dedicada a presentar la trayectoria de Súper ArrMar, destacando sus 20 años de servicio y su presencia en la comunidad.

### Catálogo de productos

Catálogo organizado para mostrar los productos disponibles en el establecimiento.

La información del catálogo está estructurada para facilitar su mantenimiento y permitir futuras ampliaciones sin modificar directamente toda la interfaz.

### Promociones y combos

Espacio destinado a mostrar ofertas, promociones y diferentes combinaciones de productos disponibles en la tienda.

### Contacto mediante WhatsApp

El sitio utiliza enlaces directos hacia WhatsApp mediante `wa.me`.

Los mensajes pueden generarse dinámicamente para facilitar consultas específicas, por ejemplo:

* Consultar la existencia de un producto.
* Preguntar por el precio de un artículo.
* Solicitar información sobre una promoción.
* Encargar un producto o combo.

Ejemplo de enlace:

```text
https://wa.me/529541814857?text=Hola,%20quiero%20consultar%20por...
```

Este mecanismo permite que el cliente pase de consultar información en el sitio a comunicarse directamente con el negocio.

---

## Tecnologías utilizadas

### Astro

Framework utilizado para la construcción del sitio web.

Astro permite desarrollar páginas rápidas y optimizadas, manteniendo una arquitectura adecuada para un sitio principalmente informativo.

**Tecnología:** [Astro](https://astro.build/)

### Tailwind CSS

Framework CSS utilizado para la construcción de la interfaz y el sistema de estilos.

Permite mantener una interfaz consistente y facilitar el desarrollo de componentes reutilizables.

**Tecnología:** [Tailwind CSS](https://tailwindcss.com/)

### Netlify

Plataforma utilizada para el despliegue del sitio.

El proyecto está configurado para realizar **despliegues continuos**, de manera que los cambios aprobados en el repositorio puedan publicarse automáticamente.

**Plataforma:** [Netlify](https://www.netlify.com/). Dominio: `superarrmar.com`.

### GitHub

Repositorio utilizado para el control de versiones, colaboración del equipo y revisión del código.

El repositorio es privado y cuenta con políticas de protección sobre la rama principal.

---

## Estructura del proyecto

La estructura puede variar conforme el proyecto evolucione, pero la organización principal se encuentra de la siguiente manera:

```text
super-arrmar/
├── public/
│   ├── admin/             # Decap CMS (index.html + config.yml)
│   ├── assets/productos/  # Imágenes de productos
│   ├── og-image.webp
│   └── robots.txt
│
├── src/
│   ├── assets/            # Logo y fotos de la tienda (optimizadas por Astro)
│   ├── components/        # Secciones de la página (Hero, Productos, Promociones, ...)
│   │   └── icons/         # Íconos de categorías
│   ├── content/           # Contenido editable desde el CMS
│   │   ├── categorias/
│   │   ├── productos/
│   │   ├── promociones/
│   │   └── galeria/
│   ├── layouts/
│   │   └── Layout.astro   # <head>, SEO, Open Graph y datos estructurados
│   ├── pages/
│   │   └── index.astro    # Página única con todas las secciones
│   ├── styles/
│   │   └── global.css
│   └── content.config.ts  # Esquemas de las colecciones de contenido
│
├── .github/CODEOWNERS
├── astro.config.mjs
├── netlify.toml           # Build, cabeceras de seguridad y caché
└── package.json
```

### Descripción de directorios

| Directorio / Archivo     | Descripción                                                                         |
| ------------------------ | ----------------------------------------------------------------------------------- |
| `public/admin/`          | Panel de Decap CMS. `docs/cms/config.local.yml` (fuera de `public/` para no publicarlo) sirve para editar en local sin OAuth.        |
| `src/components/`        | Secciones de la página. Promociones, productos y galería leen de `src/content/`.    |
| `src/content/`           | Productos, categorías, promociones y fotos de la galería, en Markdown.              |
| `src/content.config.ts`  | Valida los campos de cada colección; un campo mal escrito rompe el build.           |
| `src/layouts/`           | Plantilla general con metadatos SEO.                                                |
| `netlify.toml`           | Build, cabeceras HTTP de seguridad y caché.                                         |

Las promociones con **Fecha fin** vencida se ocultan en el siguiente despliegue.

> La estructura mostrada sirve como referencia y puede ajustarse conforme se incorporen nuevos componentes, páginas o funcionalidades.

---

## Instalación y ejecución local

### Requisitos

Antes de ejecutar el proyecto localmente se necesita tener instalado:

* [Node.js](https://nodejs.org/)
* npm
* Git

### 1. Clonar el repositorio

```bash
git clone https://github.com/NarcisoIn/super-arrmar.git
```

Entrar al directorio del proyecto:

```bash
cd super-arrmar
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar el servidor de desarrollo

```bash
npm run dev
```

Por defecto, Astro mostrará una dirección similar a:

```text
http://localhost:4321
```

La aplicación puede visualizarse desde el navegador utilizando la URL indicada por Astro.

### Otros comandos útiles

Generar una compilación para producción:

```bash
npm run build
```

Previsualizar la compilación:

```bash
npm run preview
```

Verificar tipos y correr las pruebas (lo mismo que hace la CI en cada PR):

```bash
npm run check
npm test
```

### Datos de contacto y horario

El teléfono, el enlace de WhatsApp y el horario viven en `src/config.ts`. Si cambian, se editan solo ahí: se actualizan todos los botones, los textos, el JSON-LD y la insignia "Abierto ahora".

---

## Panel de administración (Decap CMS)

El contenido (productos, categorías, promociones y galería) se edita en `https://superarrmar.com/admin/`. Cada cambio guardado es un commit en `main`, y Netlify vuelve a desplegar el sitio. Quien edite necesita una cuenta de GitHub con permiso de escritura en el repositorio.

### Login con GitHub

El inicio de sesión lo hace el proveedor OAuth de Netlify (no hay funciones propias). Configuración, una sola vez:

1. GitHub → Settings → Developer settings → OAuth Apps → New OAuth App.
   - Homepage URL: `https://superarrmar.com`
   - Authorization callback URL: `https://api.netlify.com/auth/done`
2. Netlify → Site configuration → Access & security → OAuth → Install provider → GitHub. Pega el Client ID y el Client secret.
3. Abre `https://superarrmar.com/admin/` e inicia sesión.

Si el repositorio es privado, la OAuth App da acceso de escritura a los repositorios del usuario que inicia sesión (scope `repo`). Cada persona solo puede escribir en lo que su cuenta ya puede escribir.

### Editar en local

El login con GitHub solo funciona en HTTPS. En local se usa el backend local de Decap, sin login:

```bash
cp docs/cms/config.local.yml public/admin/config.yml
npx decap-server        # en otra terminal
npm run dev             # abre http://localhost:4321/admin/
```

Antes de hacer commit, restaura la configuración real con `git checkout public/admin/config.yml`.

### Problemas comunes

| Error | Solución |
|-------|----------|
| `redirect_uri_mismatch` | El callback de la OAuth App en GitHub debe ser exactamente `https://api.netlify.com/auth/done` |
| El popup de login no abre o se cierra | El dominio debe estar asignado al sitio en Netlify (Domain management) |
| "Failed to persist entry" al guardar | La cuenta no tiene permiso de escritura en el repo, o `main` exige Pull Request (Decap escribe directo en `main`) |

---

## Flujo de trabajo de desarrollo

El repositorio utiliza un flujo basado en ramas, Pull Requests y revisión de código para evitar realizar cambios directamente sobre `main`.

### Rama principal

La rama:

```text
main
```

representa la versión estable del proyecto.

La rama se encuentra protegida, por lo que los cambios deben pasar por el proceso de revisión definido por el equipo.

### Desarrollo mediante ramas

Cada funcionalidad, corrección o cambio importante debe realizarse desde una rama independiente.

Ejemplos:

```bash
git checkout -b feature/catalogo-productos
```

```bash
git checkout -b feature/contacto-whatsapp
```

```bash
git checkout -b fix/header-responsive
```

Una vez finalizado el desarrollo, los cambios se envían al repositorio:

```bash
git add .
git commit -m "feat: agregar catálogo de productos"
git push origin feature/catalogo-productos
```

### Pull Requests

Después de subir la rama, se crea un **Pull Request hacia `main`**.

El Pull Request permite:

1. Revisar los cambios realizados.
2. Detectar posibles errores antes de integrarlos.
3. Obtener la aprobación requerida.
4. Mantener un historial claro de las modificaciones.

Los cambios no deben integrarse directamente en `main` sin pasar por el proceso establecido.

### Code Owners

El repositorio utiliza un archivo:

```text
.github/CODEOWNERS
```

para definir los responsables de revisión de determinadas partes del proyecto.

Cuando un Pull Request modifica archivos administrados por un Code Owner, GitHub solicita la revisión correspondiente antes de permitir la integración.

Este mecanismo ayuda a mantener una revisión formal del código dentro del equipo.

### Despliegue continuo

Después de que los cambios son aprobados y se integran correctamente en `main`, **Netlify realiza el despliegue automatizado** del proyecto.

Flujo general:

```text
Desarrollo
    │
    ▼
Feature Branch
    │
    ▼
Pull Request
    │
    ▼
Revisión / Code Owners
    │
    ▼
Merge a main
    │
    ▼
Netlify
    │
    ▼
Despliegue automático
```

De esta forma, el repositorio mantiene separadas las etapas de desarrollo, revisión e implementación.

---

## Estado del proyecto

El proyecto se encuentra orientado a la implementación de una **plataforma web informativa para Súper ArrMar**, con posibilidad de ampliar posteriormente sus funcionalidades.

La arquitectura actual prioriza:

* Rendimiento.
* Mantenibilidad.
* Diseño responsive.
* Facilidad de actualización del catálogo.
* Comunicación directa mediante WhatsApp.
* Control de versiones y revisión de cambios.
* Despliegue automatizado.

Las funcionalidades de comercio electrónico, carrito de compras y pagos en línea **no forman parte del alcance actual**.

---

## Créditos

Proyecto desarrollado como parte de la materia:

**Gestión de Proyectos de Software**
**Ingeniería en Sistemas Computacionales — 7.º Semestre**
**TecNM Campus Pinotepa**

### Equipo de desarrollo

* **Iván Narciso Guzmán Hernández**
* **Edgar Eli Portillo López**

---

## Licencia

Copyright © 2026 Súper Arrmar y los autores del proyecto. **Todos los derechos reservados.**

El código se publica solo para consulta. No se permite copiarlo, modificarlo, redistribuirlo ni usar las marcas, imágenes o datos de Súper Arrmar sin autorización previa y por escrito. Ver [LICENSE](LICENSE).
