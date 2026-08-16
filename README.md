# Mecánica Móvil BA

Landing page para un servicio de mecánica automotriz a domicilio en CABA y Buenos Aires.

## Características

- HTML, CSS y JavaScript puro.
- Diseño responsive, mobile-first.
- Botones de contacto por WhatsApp y teléfono.
- Botón flotante de WhatsApp.
- Carrusel de testimonios.
- Preguntas frecuentes desplegables.
- SEO local con datos estructurados `AutoRepair`.
- `robots.txt` y `sitemap.xml`.
- Cabeceras de seguridad para Cloudflare Pages mediante `_headers`.
- Logo oficial en `img/logo.png`.

## Estructura

```text
mecanico-movil-ba/
├── index.html
├── README.md
├── robots.txt
├── sitemap.xml
├── _headers
├── css/
│   └── estilos.css
├── js/
│   └── scripts.js
└── img/
    └── logo.png
```

## Abrir localmente

No necesita instalación ni dependencias.

1. Abrí la carpeta del proyecto.
2. Hacé doble clic en `index.html`.
3. Para probarlo de forma más fiel a un servidor web, podés usar la extensión **Live Server** de Visual Studio Code.

## Subir a GitHub

El repositorio debe contener directamente `index.html`, `css`, `js`, `img`, `robots.txt`, `sitemap.xml`, `_headers` y `README.md`.

No subas una carpeta adicional que genere una ruta como:

```text
repositorio/mecanico-movil-ba/index.html
```

La estructura correcta es:

```text
repositorio/index.html
repositorio/css/estilos.css
repositorio/js/scripts.js
repositorio/img/logo.png
```

### Método sencillo desde el navegador

1. Entrá en [https://github.com](https://github.com) e iniciá sesión.
2. Presioná **New repository**.
3. Elegí un nombre, por ejemplo `mecanico-movil-ba`.
4. Seleccioná **Public**.
5. No marques la opción de crear README, porque este proyecto ya tiene uno.
6. Presioná **Create repository**.
7. Entrá en **Add file → Upload files**.
8. Abrí la carpeta local `mecanico-movil-ba`.
9. Seleccioná todos sus archivos y carpetas: `index.html`, `css`, `js`, `img`, `robots.txt`, `sitemap.xml`, `_headers` y `README.md`.
10. Arrastralos al área de carga de GitHub.
11. Presioná **Commit changes**.

Importante: subí el contenido de `mecanico-movil-ba`, no la carpeta contenedora como un único elemento.

### Método recomendado con GitHub Desktop

1. Instalá GitHub Desktop desde [https://desktop.github.com](https://desktop.github.com).
2. Iniciá sesión con tu cuenta de GitHub.
3. Elegí **File → Add local repository**.
4. Seleccioná la carpeta local `mecanico-movil-ba`.
5. Si aparece un aviso indicando que no es un repositorio Git, elegí **Create a repository**.
6. Escribí un mensaje como `Primera versión del sitio`.
7. Presioná **Commit to main**.
8. Presioná **Publish repository**.
9. Confirmá que el repositorio sea público si querés usar GitHub Pages.

## Activar GitHub Pages

1. Abrí el repositorio en GitHub.
2. Entrá en **Settings → Pages**.
3. En **Build and deployment**, elegí **Deploy from a branch**.
4. Seleccioná la rama `main` y la carpeta `/ (root)`.
5. Presioná **Save**.
6. Esperá unos minutos y GitHub mostrará la URL publicada.

## Publicar en Cloudflare Pages

Cloudflare Pages es el destino recomendado porque permite aplicar las cabeceras de seguridad del archivo `_headers`.

1. Entrá en [https://dash.cloudflare.com](https://dash.cloudflare.com).
2. Abrí **Workers & Pages**.
3. Elegí **Create application → Pages → Connect to Git**.
4. Conectá GitHub y seleccioná el repositorio.
5. En la configuración de build, dejá el comando vacío.
6. Dejá el directorio de salida como `/` o vacío.
7. Presioná **Save and Deploy**.
8. Cloudflare asignará una URL gratuita terminada en `.pages.dev`.

El archivo `_headers` debe permanecer en la raíz del repositorio para que Cloudflare Pages aplique CSP, HSTS, protección contra iframes y otras cabeceras de seguridad.

## Antes de usar un dominio propio

Cuando tengas el dominio definitivo, actualizá estas referencias:

- `canonical` en `index.html`.
- `og:url` en `index.html`.
- `og:image` y las imágenes de Twitter en `index.html`.
- `url`, `@id`, `image` y `logo` del JSON-LD.
- La URL del sitemap en `robots.txt`.
- La URL de `sitemap.xml`.

## Datos actualmente configurados

- WhatsApp: `+54 9 3765 19-4886`.
- Email: `Fd903623@gmail.com`.
- Cobertura: CABA y Buenos Aires.
- Horario: lunes a viernes, 24 horas.
- Fines de semana: sin atención regular.

Los testimonios, métodos de pago y algunos textos comerciales son provisionales y deben reemplazarse por información real antes del lanzamiento definitivo.
