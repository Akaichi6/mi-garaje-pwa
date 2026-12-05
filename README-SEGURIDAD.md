# Mi Garaje 4.5 — versión reorganizada

## Archivos
- `index.html`: estructura HTML y metadatos.
- `styles.css`: estilos extraídos del documento original.
- `app.js`: lógica JavaScript extraída y ajustes de seguridad/accesibilidad.

Mantén los tres archivos en la misma carpeta y sirve `index.html` desde un servidor estático o abre el archivo localmente. La app conserva el almacenamiento del navegador (`localStorage` e IndexedDB) del origen/navegador donde ya se utilizaba; cambiar de origen (por ejemplo, de `file://` a un dominio) puede hacer que los datos anteriores no aparezcan. Exporta una copia JSON antes de migrar.

## CSP recomendada para producción

Configúrala como **cabecera HTTP** del servidor, no como etiqueta `meta`, especialmente porque `frame-ancestors` solo funciona como cabecera. La política siguiente es una base compatible con esta versión:

```http
Content-Security-Policy: default-src 'self'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; connect-src 'self'; upgrade-insecure-requests
Referrer-Policy: strict-origin-when-cross-origin
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

`style-src 'unsafe-inline'` se mantiene porque la aplicación genera estilos inline dinámicos (por ejemplo, estilos de gráficos, vistas y previsualizaciones). No se permite JavaScript inline: la lógica se carga desde `app.js`. Para endurecer más la CSP, habría que migrar progresivamente esos estilos dinámicos a clases CSS o propiedades controladas y retirar `unsafe-inline`.

## Límites y recomendaciones
- La app es cliente puro: no tiene backend. `form-action 'self'` limita envíos de formularios, pero no sustituye validación de servidor si se añade una API.
- Los datos del garaje y las fotos son información personal. Protege el dispositivo/cuenta del sistema y guarda copias cifradas en un lugar seguro. No publiques los JSON de respaldo.
- Las fotos importadas desde una copia se aceptan únicamente como `data:image` raster en base64; se descartan otros esquemas para evitar URLs ejecutables.
- Antes de publicar, prueba alta/edición/borrado, importación/exportación, documentos adjuntos, impresión y navegación móvil con una copia de los datos.
- Se ha comprobado la sintaxis de `app.js` con Node.js. No equivale a una auditoría dinámica completa ni a una prueba en todos los navegadores.


## Instalación como PWA
- Publica la carpeta completa en un alojamiento HTTPS (o prueba en `localhost`).
- Mantén `index.html`, `styles.css`, `app.js`, `manifest.json`, `sw.js` y `icons/` juntos.
- Android: abre la URL en Chrome y usa «Instalar aplicación» o «Añadir a pantalla de inicio».
- iPhone/iPad: abre la URL en Safari, pulsa Compartir y elige «Añadir a pantalla de inicio».
- El Service Worker almacena únicamente la interfaz local indicada en `sw.js`. No intercepta solicitudes POST ni URLs `blob:`/`data:`. La importación y exportación JSON continúan ejecutándose desde la lógica original.
- Los datos locales no se sincronizan entre dispositivos. Exporta/importa la copia JSON para trasladarlos.
- Para publicar una actualización de la interfaz, incrementa `CACHE_NAME` en `sw.js` (por ejemplo, `mi-garaje-shell-v2`).
