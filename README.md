# Semali, S.R.L. — sitio web

Sitio estático para Semali, S.R.L. (especialistas en hidrosiembra, paisajismo, sistemas de
riego y jardinería), construido con [Astro](https://astro.build) + [Tailwind CSS](https://tailwindcss.com).
Sin login para visitantes; formulario de contacto sin backend propio; panel de administración
protegido para editar proyectos y fotos.

## Stack

- **Astro** — genera HTML estático, sin JavaScript innecesario, rápido y bueno para SEO.
- **Tailwind CSS v4** — estilos utilitarios, tema de color centralizado en `src/styles/global.css`.
- **TypeScript** — tipado en datos y componentes.
- **Astro Content Collections** — los proyectos (`src/content/proyectos/*.md`) se leen con
  `getCollection`, así el panel de admin puede agregar/editar sin tocar código.
- **Decap CMS + Netlify Identity + Git Gateway** — panel de admin en `/admin`, sin backend
  propio: cada cambio es un commit al repositorio.
- **Netlify Forms** — recibe las solicitudes de contacto por correo, sin servidor propio.

## Correr en local

```bash
npm install
npm run dev
```

Abre `http://localhost:4321`.

```bash
npm run build     # genera el sitio en dist/
npm run preview   # sirve el build de producción en local
npm run format    # formatea todo con Prettier
```

## Estructura

```
src/
├── components/       Navbar, Footer, tarjetas, botón, elemento de firma visual
├── content/
│   └── proyectos/    Un archivo .md por proyecto (editable desde /admin)
├── content.config.ts Esquema de la colección "proyectos"
├── data/site.ts       Textos fijos: misión, visión, valores, servicios, clientes, contacto
├── layouts/Layout.astro
├── pages/             Una página por ruta (/, /nosotros, /servicios, /proyectos, /contacto)
└── styles/global.css  Paleta de color y tipografía (tema Tailwind)
```

**Para editar texto fijo** (misión, visión, valores, servicios, clientes, teléfono, correo):
edita `src/data/site.ts` directamente y vuelve a desplegar (o hazlo desde GitHub, Netlify
redepliega solo).

**Para agregar/editar proyectos con fotos**: hazlo desde `/admin` (ver abajo) — no requiere
tocar código.

## Contenido pendiente

- Las fotos actuales de `/proyectos` son recortes de las capturas de pantalla que se
  enviaron — funcionan, pero **lo ideal es reemplazarlas por los archivos de imagen
  originales** (mejor calidad, sin la barra del navegador). Se suben desde `/admin`.
- Hay proyectos mencionados en el material de la empresa (academias de béisbol de Grandes
  Ligas, Odebrecht, Estadio Quisqueya, Santo Domingo Country Club, Hoteles Bahía Príncipe)
  listados en `/proyectos` como "proyectos de referencia" sin foto — si hay fotos de esos
  trabajos, se pueden agregar como proyectos completos.
- El texto de misión en `src/data/site.ts` fue ajustado del original (que sonaba genérico,
  como de una empresa de investigación de mercado) para hablar del negocio real. Si se
  prefiere el texto oficial palabra por palabra, está documentado en un comentario en ese
  mismo archivo.

## Desplegar en Netlify (gratis)

1. Sube este proyecto a un repositorio de GitHub (ver sección siguiente).
2. En [netlify.com](https://netlify.com), "Add new site" → "Import an existing project" →
   conecta el repo de GitHub.
3. Build command: `npm run build` — Publish directory: `dist` (ya están en `netlify.toml`,
   Netlify los detecta solo).
4. Deploy. Netlify da una URL gratis tipo `semali-srl.netlify.app`.
5. Cuando compren un dominio: Site settings → Domain management → Add a domain. Solo se
   apuntan los DNS, cero cambios de código.

## Activar el formulario de contacto

Netlify detecta el formulario automáticamente en el primer deploy (busca `data-netlify="true"`
en el HTML generado). Las solicitudes llegan a Site settings → Forms → Form notifications →
agregar notificación por correo con `semalisrl@hotmail.com`. Límite gratis: 100 envíos/mes.

## Activar el panel de administración (`/admin`)

1. En el sitio de Netlify: **Site settings → Identity → Enable Identity**.
2. **Identity → Registration**: cambiar a "Invite only" (para que nadie más se registre).
3. **Identity → Services → Git Gateway**: activarlo (permite que el CMS haga commits sin
   que tú o tu papá necesiten cuenta de GitHub).
4. **Identity → Invite users**: invita el correo de tu papá y el tuyo.
5. Entra a `tudominio.netlify.app/admin`, revisa el correo de invitación, crea tu contraseña.
6. Desde ahí pueden subir fotos y editar proyectos — cada cambio es un commit revisable
   antes de publicarse (workflow editorial activado en `public/admin/config.yml`).

Recomendado: activar 2FA en Identity para una capa extra de seguridad.

## Subir a GitHub

```bash
git add .
git commit -m "feat: sitio inicial de Semali, S.R.L."
git branch -M main
git remote add origin <url-de-tu-repo>
git push -u origin main
```

Ya quedaron configurados:

- **Husky + lint-staged**: formatea el código automáticamente antes de cada commit.
- **GitHub Actions** (`.github/workflows/ci.yml`): en cada push/PR corre formato + build,
  para detectar errores antes de que lleguen a producción.
- **Dependabot** (`.github/dependabot.yml`): abre PRs automáticos cuando una dependencia
  tiene una actualización de seguridad.

Flujo de trabajo sugerido: crear una rama `feature/algo`, hacer el cambio, abrir un Pull
Request hacia `main`, revisar que el CI pase en verde, y mergear. `main` se despliega solo.

## Seguridad

- Headers de seguridad (CSP, HSTS, X-Frame-Options, etc.) configurados en `netlify.toml`,
  servidos por el CDN de Netlify.
- HTTPS automático y gratis vía Let's Encrypt (lo maneja Netlify).
- Formulario con campo honeypot (`empresa-web`) para filtrar bots sin gastar cuota.
- Cero secretos en el repositorio. Si más adelante se agrega una API key (ej. para
  analytics), va en Netlify → Site settings → Environment variables, nunca en el código.
- Panel de admin protegido por Netlify Identity — acceso solo por invitación.

## Siguientes pasos pendientes

- [ ] Subir las fotos originales de los proyectos (reemplazan los recortes de captura
      actuales) desde `/admin` una vez esté activado.
- [ ] Confirmar si el logo real de Semali (el de la gota azul o el de la casa verde) debe
      reemplazar el ícono de texto actual del navbar — si me pasas el archivo del logo lo
      integro.
- [ ] Si más adelante se necesita algo con lógica de servidor (ej. cotizaciones
      automáticas), agregar Netlify Functions — no requiere cambiar de proveedor ni
      reescribir el sitio.
