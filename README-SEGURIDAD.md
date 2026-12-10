# Mi Garaje — seguridad, almacenamiento y límites

## Modelo de funcionamiento

Mi Garaje es una PWA cliente: no tiene un backend propio ni sincroniza los datos del garaje con un servidor. Los vehículos, movimientos, recordatorios y preferencias se almacenan en el navegador y quedan vinculados al origen y al perfil del navegador utilizados.

La aplicación usa:
- `localStorage` para el estado principal.
- IndexedDB para documentos, claves y diarios de recuperación.
- OPFS para las copias internas cifradas.

**Cifrado de los datos activos:** el estado principal guardado bajo la clave `garage` de `localStorage` es JSON sin cifrado de aplicación. Los documentos adjuntos se almacenan como Blob en IndexedDB, también sin cifrado de aplicación. El cifrado AES-256-GCM descrito más abajo protege las copias internas y exportadas, no el almacenamiento activo. Por tanto, alguien que consiga acceso al perfil del navegador o a los almacenes locales del dispositivo podría leer los datos activos. Protege el dispositivo con bloqueo de pantalla y cifrado del sistema, evita perfiles compartidos y no uses Mi Garaje en dispositivos públicos. No se ha activado cifrado adicional del estado activo: requiere decidir cómo desbloquear y recuperar la clave, migrar datos existentes sin pérdida y cifrar también los adjuntos.

Cambiar de navegador, perfil o dominio puede hacer que los datos locales anteriores no aparezcan. Borrar los datos del sitio o desinstalar el navegador puede eliminar tanto las copias internas como las claves que permiten descifrarlas. Mantén una copia externa protegida. El almacenamiento web depende además de las cuotas y políticas del navegador: Mi Garaje no solicita actualmente la persistencia de almacenamiento mediante `navigator.storage.persist()`, por lo que el navegador conserva la decisión final y, en determinadas circunstancias de presión de espacio, podría desalojar datos del origen. Una futura opción para solicitar esa protección tendría que ser voluntaria, explicada y activada mediante una acción del usuario; el navegador puede denegarla. No sustituye las copias externas.

**Conexiones externas:** la interfaz y las seis variantes tipográficas utilizadas se sirven desde el propio origen. El smoke test de Chromium verifica que las solicitudes HTTP de la PWA permanecen en el mismo origen y que no se contacta con Google Fonts. La aplicación no incorpora un backend ni una ruta de sincronización de registros, documentos o copias. Esta comprobación automatizada no equivale a una captura exhaustiva del tráfico de todos los dispositivos y navegadores.

## Copias de seguridad y restauración

- Las copias internas se cifran con AES-256-GCM. Cada copia tiene una clave independiente que la aplicación conserva en IndexedDB.
- La exportación externa genera un archivo cifrado `.mgbak` y un archivo de clave `.mgkey`. Ambos son necesarios para recuperar la copia en otro dispositivo.
- Guarda el archivo de clave separado del archivo cifrado. Quien consiga ambos podrá descifrar la copia.
- Antes de restaurar, la aplicación crea y verifica una copia preventiva. Si no puede verificarla, cancela la restauración.
- La restauración registra sus fases y activa protección si no puede garantizar una recuperación coherente.

Las copias cifradas protegen la confidencialidad del archivo, pero no son un antivirus ni garantizan que el dispositivo esté libre de malware.

## Documentos, fotografías e importaciones

**Documentos adjuntos**
- Formatos admitidos: PNG, JPEG, WebP, GIF, PDF, DOC, DOCX, XLS, XLSX y TXT.
- Máximo de 10 MiB por archivo adjunto.
- En las copias, máximo de 100 documentos y 40 MiB acumulados.
- Los MIME y las extensiones se contrastan para evitar tipos no admitidos o inconsistentes. No se analiza el contenido con un motor antimalware: abre los documentos descargados con aplicaciones de confianza y actualizadas.

**Fotografías de vehículos**
- Formatos rasterizados admitidos: PNG, JPEG, WebP y GIF. SVG y otros formatos no se aceptan como fotografías.
- Máximo de 10 MiB por archivo y 25 megapíxeles de resolución.
- La comprobación de resolución se realiza después de que el navegador decodifique la imagen; limita la creación del canvas, pero no elimina toda la memoria que el decodificador pueda necesitar.

**Importación de historiales**
- Formatos: TXT, CSV, DOCX y XLSX.
- Máximo de 15 MiB por archivo.
- En archivos Office, el lector ZIP limita cada entrada descomprimida a 30 MiB y el archivo a 10.000 entradas.
- Se admiten hasta 10.000 registros importados y 5.000 caracteres por descripción.
- La importación se previsualiza antes de incorporarse al historial; no sustituye los registros existentes.

## Política de seguridad del contenido (CSP)

`index.html` incluye una CSP de metaetiqueta. Sus directivas principales son:
- `default-src 'self'` y `script-src 'self'`: recursos por defecto y JavaScript del mismo origen.
- `object-src 'none'` y `frame-src 'none'`: bloquean objetos y marcos embebidos.
- `connect-src 'self'` y `form-action 'self'`: limitan conexiones y envíos de formularios al mismo origen.
- `upgrade-insecure-requests`: hace que el navegador convierta solicitudes de recursos HTTP en HTTPS; no sustituye HSTS ni actualiza enlaces de navegación a otros dominios.
- `img-src 'self' data: blob:`: permite imágenes locales, previsualizaciones y documentos temporales.
- `style-src` mantiene `'unsafe-inline'` por los estilos dinámicos actuales; las hojas CSS y tipografías se sirven desde el mismo origen (`'self'`).

**Límite del alojamiento actual:** GitHub Pages no ofrece configuración de cabeceras HTTP personalizadas (incluido un archivo `_headers`). Por tanto, esta CSP no puede aplicar `frame-ancestors`: `frame-src 'none'` bloquea que Mi Garaje cargue marcos externos, pero no impide que otro sitio incruste Mi Garaje en un iframe. Tampoco podemos añadir desde el repositorio `X-Content-Type-Options: nosniff`, HSTS, `Permissions-Policy` o `Cross-Origin-Opener-Policy`. La metaetiqueta `upgrade-insecure-requests` reduce el riesgo de recursos HTTP mixtos, pero no sustituye HSTS. Si se necesita cerrar esas brechas, habrá que usar un alojamiento o proxy que permita cabeceras HTTP reales; no se cambia el proveedor actual sin una decisión expresa.

Referencias técnicas: [GitHub Community: cabeceras HTTP en Pages](https://github.com/orgs/community/discussions/54257), [MDN: limitaciones de `frame-ancestors` en meta CSP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors), [MDN: `upgrade-insecure-requests`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/upgrade-insecure-requests), [MDN: `X-Content-Type-Options`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Content-Type-Options).

## Recursos visuales y tipografías

- Las familias Barlow y Barlow Semi Condensed se distribuyen como archivos locales en `fonts/`, bajo SIL Open Font License 1.1; el texto de licencia se conserva en `fonts/OFL.txt`.
- El Service Worker incluye las seis variantes utilizadas en la caché de interfaz para que la tipografía también esté disponible sin conexión.
- `index.html` ya no solicita hojas de estilo ni archivos de fuentes a Google Fonts. La CSP limita `style-src` y `font-src` al mismo origen (manteniendo la excepción de estilos inline que requiere la interfaz actual).

## PWA y actualizaciones

- El Service Worker almacena únicamente la interfaz local declarada en `sw.js`.
- No intercepta solicitudes POST ni recursos externos, `blob:` o `data:`.
- Una versión nueva espera a que el usuario pulse «Actualizar ahora»; la actualización no debe forzar la recarga de las demás pestañas.
- Las escrituras del estado principal, la restauración externa y la recuperación guiada comparten un bloqueo exclusivo Web Locks (`mi-garaje-state-write-v1`). Se conserva además la comparación de instantánea de `localStorage` como defensa adicional. Si el navegador no ofrece Web Locks o no permite adquirirlo, las operaciones de escritura/restauración fallan de forma cerrada: no se usa un fallback sin exclusión mutua.
- Esta coordinación cubre pestañas del mismo origen y perfil; no sincroniza datos entre dispositivos ni sustituye una base de datos transaccional.
- Los datos locales no se sincronizan entre dispositivos. Para trasladarlos, utiliza la exportación cifrada y su clave correspondiente.

## Verificación y alcance

Versión funcional publicada al cierre de esta revisión: **Mi Garaje 4.7.64 · compilación 88**.

Mi Garaje solicita permiso únicamente para notificaciones locales y no utiliza APIs de geolocalización, cámara ni micrófono. La prueba estática vigila que estas superficies no se incorporen accidentalmente.

El repositorio incorpora pruebas automatizadas de:
- Sintaxis, regresiones estáticas y política CSP.
- Renderizado seguro frente a XSS, vistas previas de historiales CSV, nombres de archivos, fichas HTML descargables y validación de copias importadas; rechazo de SVG/HTML como fotografías activas.
- MIME, extensiones, ciclo de vida de URLs temporales y carga de fotografías.
- Límites de importación de historiales y lector ZIP de Office.
- Actualización/offline del Service Worker y coordinación entre pestañas.
- Restauración, recuperación y transacciones de IndexedDB, incluidas pruebas con IndexedDB real en Chromium y Firefox.
- Creación de copias internas: fallo de creación de entradas OPFS, verificación AES-GCM y limpieza conservadora de archivos/claves.
- Smoke test de la PWA en Chromium real: arranque, navegación, apertura/cierre del formulario de vehículo, carga de fuentes locales, comprobación de las seis fuentes en caché y recarga real sin conexión.

La validación de CI utiliza Ubuntu 24.04, Node.js 22.16.0 y Playwright 1.65.2. Estas pruebas no equivalen a una auditoría dinámica exhaustiva en todos los dispositivos, a fuzzing completo de formatos Office ni a análisis antimalware. Las pruebas automatizadas no utilizan los datos reales del usuario.

## Instalación

- Publica la carpeta completa en un alojamiento HTTPS (o prueba en `localhost`).
- Mantén `index.html`, `styles.css`, `app.js`, `manifest.json`, `sw.js` e `icons/` juntos.
- Android: abre la URL en Chrome y utiliza «Instalar aplicación» o «Añadir a pantalla de inicio».
- iPhone/iPad: abre la URL en Safari, pulsa Compartir y elige «Añadir a pantalla de inicio».


- Las operaciones del almacén IndexedDB de claves de copias gestionan también los eventos `abort` y evitan dejar promesas pendientes si una transacción se cancela. La prueba de restauración simula éxito y aborto de lectura, escritura y borrado, verificando el cierre de conexiones.


## Diagnóstico de copias internas — compilación 89

La pantalla de copias internas incluye un diagnóstico manual de solo lectura. Comprueba los sobres OPFS, la correspondencia entre nombre e identificador, la disponibilidad de la clave AES-GCM, el descifrado y la validación del contenido; también identifica claves residuales sin archivo asociado. No elimina, repara ni sobrescribe archivos o claves. Una incidencia se muestra para revisión, nunca se corrige automáticamente.

La prueba automatizada usa OPFS/IndexedDB simulados con copias válidas, sobres dañados, claves ausentes e identificadores incoherentes, y confirma que el diagnóstico no invoca operaciones destructivas. La validación CI también ejecuta recuperación IndexedDB real y persistencia de claves/OPFS en Chromium y Firefox.


El diagnóstico asocia también los identificadores válidos del nombre de archivo antes de evaluar el sobre. Así, si un sobre está dañado, la clave que podría corresponder a ese archivo no se etiqueta erróneamente como residual solo porque el contenido no se pueda leer. La prueba cubre este caso.
