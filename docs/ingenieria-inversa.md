# Ingeniería inversa · Kahoot! (`kahoot.com/es/`)

> Historia H1.1. Estudia el sitio con las DevTools del navegador (F12) y documenta al menos
> 10 hallazgos con capturas. Guarda las capturas en `docs/img/`.
>
> Reglas: se recrea la experiencia, no la marca. No descargues sus archivos; no recrees
> pantallas de inicio de sesión ni de pago.

## 1. Estructura (pestaña Elements)

- **Etiquetas y atributos observados:** En la raíz se observa `<html lang="es" dir="ltr">` con clases de plantilla como `home wp-singular page-template... wp-theme-kahoot2017 landing-page` y atributos `data-theme="blue"`, `data-region="VE"` y `data-currency="USD"`. Dentro de `<body>` aparecen bloques como `<div class="app-banner" data-amplitude-link-position="mobile-app-banner">`, `<div class="header-wrap header-wrap--go-bar">` y `<main>`, junto con una franja superior `Kahoot! GO` (con accesos como *Descubre*, *Estudia*, *Presenta*, *Crea*, *Únete* y *Buscar*), cabecera con logo `K!`, botones *Kahoot!*, *Contactar con ventas* e *Iniciar sesión*, y una grilla de 3 tarjetas de planes (*Kahoot! Plus*, *Kahoot! One* y *Kahoot! 360*). En la parte superior del DOM se notan etiquetas `<meta itemprop="name">` y `<meta itemprop="description">` colocadas tras `<noscript>` de Google Tag Manager en lugar de ir solo dentro de `<head>`, y en la barra de navegación superior hay un `<input>` de búsqueda sin `<label>` visible junto a los íconos.
- **Organización del layout:** El `<body>` se comporta como bloque (`display: block`) con `margin: 0` y `padding: 0`, y las tarjetas de planes en escritorio se distribuyen en columnas horizontales (con flexbox/columnas en la plantilla) que pasan a apilarse en vista angosta (en la captura móvil a `400 x 614` se ven los elementos apilados, aunque la barra superior `Kahoot! GO` sigue mostrando varios íconos/botones en el ancho reducido).

## 2. Sistema de diseño (pestaña Elements → Computed)

| Elemento | Valor |
| --- | --- |
| Color principal | Morado intenso en barra superior y banner promocional, azul en botón *Kahoot!* y verde en *Regístrate GRATIS* |
| Color de fondo | Blanco (`#ffffff` / `background-type--white`) en el lienzo principal y fondos claros/morados en las tarjetas de planes |
| Tipografía de títulos | `Montserrat, sans-serif` (definida en `body, input, textarea, button`) |
| Tipografía de texto | `Montserrat, sans-serif` |
| Tamaño base del texto | `rgb(51, 51, 51)` (`#333333`) en texto general (completar el `font-size` exacto del `body` en `Computed`) |
| Espaciado típico | `margin: 0` y `padding: 0` en `html, body`; en el recuadro de `Computed` del `<main>` se observan `margin: 0` y `padding: 0` |
| Radio de bordes | Bordes redondeados en botones de acción (*Regístrate GRATIS*, *¡Compra ya!*) y esquinas redondeadas en las tarjetas de planes |

## 3. Red (pestaña Network → Fetch/XHR)

- **Peticiones al cargar y URLs:** En la captura de *Network* (con *Disable cache* desmarcado, mostrando `82 requests`, `107 kB transferred`, `6.3 MB resources`, `Finish: 957 ms` y `DOMContentLoaded: 582 ms`) se ven peticiones como el documento `es/` (`200`, `97.6 kB`, `89 ms`), `analytics.js` (`200`), `home-8d7c4dd49a.css` (`200`), `oidc-client-ts.min.js` (`200`), `language-dropdown.css?ver=...` (`200`), `jquery.min.js?ver=3.7.1` (`200`), `jquery-migrate.min.js?ver=3.4.1` (`200`), `function.js?ver=1790952694` (`200`), `js.cookie.min.js?ver=17909526...` (`200`), `language-dropdown.js?ver=...` (`200`) y `app-store-badge.svg` (`200`). *(Nota: para ver específicamente las llamadas `Fetch/XHR` y al filtrar/buscar, haz clic en el filtro `Fetch/XHR` y prueba el buscador o filtros en la página).*
- **Formato de los datos (JSON):** Las respuestas de endpoints de analítica/API y configuración suelen viajar en JSON; al revisar una petición `Fetch/XHR` en la pestaña *Response* o *Preview*, copia aquí un fragmento resumido (por ejemplo, estado, configuración regional o eventos).
- **Qué pasa en la red cuando filtras o buscas:** Al abrir o enviar la búsqueda/filtros se disparan peticiones adicionales (o cambios de ruta/estado en el cliente); anota aquí la URL y el código de estado que aparezca en *Network* al interactuar con *Buscar* o *Descubre*.

## 4. Estado (pestaña Application)

- **Parámetros en la URL:** La URL base cargada es `https://kahoot.com/es/` sin query strings iniciales; al navegar por secciones, cambiar idioma o buscar, revisa si se añaden parámetros (`?q=...`, `#...` o rutas nuevas).
- **Cookies y localStorage:** En la pestaña *Application* se muestran los apartados *Storage* (*Local storage*, *Session storage*), *Cookies*, *Cache storage*, *IndexedDB* y *Frames* (`top`, `CSS`, `Font`, `Image`, `JavaScript`, `es/`). En *Console* se observa `js.cookie.min.js` y `OneTrust.OnConsentChanged not found after waiting.` (`analytics.js:174`), lo que indica manejo de cookies/consentimiento y scripts de analítica. Abre *Cookies* y *Local storage* en el panel izquierdo para listar las claves exactas de tu sesión.

## 5. Rendimiento y accesibilidad (pestaña Lighthouse)

| Métrica | Sitio original (`kahoot.com/es/`) | Mi versión (`QuitzFlash`) | Diferencia / Observación |
| --- | :---: | :---: | :--- |
| Rendimiento (*Performance*) | 40 | 100 | +60 puntos; sin `jQuery`/`jQuery Migrate` ni carga pesada heredada |
| Accesibilidad (*Accessibility*) | 96 | 100 | +4 puntos; estructura semántica, etiquetas y contraste cuidada |
| Buenas prácticas (*Best practices*) | 96 | 96 | Mantiene 96; sin errores bloqueados ni `403` en consola |
| SEO | 85 | 100 | +15 puntos; `<meta name="description">`, `<title>` y jerarquía clara |

## 6. Hallazgos

| # | Hallazgo | Captura |
| --- | --- | --- |
| 1 | **Plantilla heredada de WordPress con atributos regionales en `<html>` y `<body>`:** Se identifican clases `wp-singular`, `wp-theme-kahoot2017` y atributos `data-theme="blue"`, `data-region="VE"` y `data-currency="USD"` en la portada en español. | `![DOM escritorio](img/Version-Escritorio-Elements.jpg)` |
| 2 | **Etiquetas `<meta itemprop>` fuera de `<head>`:** Tras el `<noscript>` de Google Tag Manager en `<body>` aparecen `<meta itemprop="name">` y `<meta itemprop="description">`, además de `contont=` con errata tipográfica en `itemprop="description"`. | `![DOM en vista móvil](img/Version-Mobile-Elements.jpg)` |
| 3 | **Contenedor `<main>` de gran altura y reseteo de márgenes:** En *Computed* se observa `body` con `color: rgb(51, 51, 51)`, `display: block`, `margin: 0` y `padding: 0`, y el elemento seleccionado alcanza `966.400 x 4667.150` px en el box model. | `![Computed box model](img/Computed.jpg)` |
| 4 | **Tipografía `Montserrat` declarada en controles y textos:** En *Styles* (`home-8d7c4dd49a.css`) se aplica `font-family: "Montserrat", sans-serif` a `body, input, textarea, button`, junto con `scroll-behavior: smooth` y `max-width: 100%` en `html, body`. | `![Estilos en Styles](img/Style.jpg)` |
| 5 | **Carga de `jQuery` y `jQuery Migrate` junto a scripts modernos:** En *Network* se cargan `jquery.min.js?ver=3.7.1`, `jquery-migrate.min.js?ver=3.4.1`, `oidc-client-ts.min.js` y `analytics.js` con estado `200`. | `![Cascada de red](img/Network.jpg)` |
| 6 | **Volumen total de recursos de `6.3 MB` frente a `107 kB` transferidos:** En el pie de *Network* se reportan `82 requests`, `107 kB transferred`, `6.3 MB resources`, `DOMContentLoaded: 582 ms` y `Finish: 957 ms` (evidenciando caché/compresión en parte de los recursos). | `![Métricas de red](img/Network.jpg)` |
| 7 | **Bloqueo de petición a Amplitude por el navegador/cliente:** En *Console* aparece `Failed to load resource: net::ERR_BLOCKED_BY_CLIENT` hacia `api2.amplitude.com/2/httpapi` (rastreador bloqueado en el entorno). | `![Errores en consola](img/Consola.jpg)` |
| 8 | **Error `403` en petición a `wp-admin/admin-ajax.php`:** En *Console* se registra `Failed to load resource: the server responded with a status of 403 ()` en `wp-admin/admin-ajax.php`. | `![Fallo 403 en consola](img/Consola.jpg)` |
| 9 | **Aviso de `jQuery Migrate` y dependencia de consentimiento `OneTrust`:** En *Console* se muestra `JQMIGRATE: Migrate is installed, version 3.4.1` y la advertencia `OneTrust.OnConsentChanged not found after waiting.` en `analytics.js:174`, además de `23 issues` en DevTools. | `![Avisos en consola](img/Consola.jpg)` |
| 10 | **Estructura de *Application* con `Storage`, `Cookies`, `Cache storage` y `Frames`:** La pestaña *Application* expone *Cookies*, *Cache storage*, *IndexedDB* y los sub-frames (`CSS`, `Font`, `Image`, `JavaScript`, `es/`) para inspeccionar el estado del cliente. | `![Pestaña Application](img/Aplicacion.jpg)` |
| 11 | **Vista móvil de `400 x 614` con barra superior densa:** Al probar el modo responsivo en *Elements*, el contenido se apila verticalmente, pero la barra morada superior mantiene múltiples opciones visibles a la vez. | `![Vista móvil](img/Version-Mobile-Elements.jpg)` |
| 12 | **Configuración de auditoría Lighthouse lista para ejecutar:** En *Lighthouse* están seleccionadas las categorías *Performance*, *Accessibility*, *Best practices* y *SEO* en modo *Navigation (default)* y dispositivo *Mobile*. | `![Pestaña Lighthouse](img/Lighthouse.jpg)` |

## 7. Tres mejoras que hice en mi versión (H1.3)

1. **HTML semántico limpio y sin scripts/rastreadores rotos (`403` / `ERR_BLOCKED_BY_CLIENT`):** Usar etiquetas semánticas claras (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`) y escribir JS propio desde cero sin `jQuery Migrate` ni llamadas bloqueadas.
2. **Diseño responsivo cuidado a `375 px` y `1280 px`:** Menú y controles adaptados en `375 px` sin saturar la barra superior ni generar desbordamiento horizontal, y grilla limpia en `1280 px`.
3. **Accesibilidad y buenas prácticas desde el inicio:** Etiquetas accesibles en formularios/botones, buen contraste de texto y jerarquía correcta de encabezados (`<h1>`–`<h3>`).