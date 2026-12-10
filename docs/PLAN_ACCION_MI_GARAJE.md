# Mi Garaje — plan de trabajo y coordinación entre IA

Documento vivo para continuar el desarrollo de Mi Garaje sin duplicar trabajo ni poner en riesgo los datos locales.

## Decisiones aprobadas para la fase 1

| Área | Decisión |
|---|---|
| Identidad cromática | Verde |
| Navegación inferior | Mantener la estructura actual y mejorar su comportamiento |
| Organización de bloques | Arrastrar y soltar |
| Logo | Explorar tres conceptos antes de elegir: monograma MG, letras con referencia automovilística y emblema geométrico |
| Desplegables | Select nativo para listas cortas; selector buscable donde las listas sean largas |

## Principios obligatorios

1. No borrar, reinicializar ni migrar registros del usuario por cambios visuales.
2. Mantener claves de almacenamiento, IDs, estructura de registros y formato de copias JSON.
3. Hacer cambios pequeños, revisables y con commits descriptivos.
4. Priorizar HTML, CSS y JavaScript nativos; no añadir servicios de pago ni dependencias sin aprobación.
5. Cuidar accesibilidad: teclado, foco visible, etiquetas, contraste y áreas táctiles.
6. Si cambian recursos de la app shell, revisar la versión de caché del Service Worker.
7. Distinguir pruebas realizadas de las que quedan pendientes en el dispositivo del usuario.

## Estado de partida revisado

- Repositorio: [Akaichi6/mi-garaje-pwa](https://github.com/Akaichi6/mi-garaje-pwa)
- Versión de interfaz observada: Mi Garaje 4.5.
- Archivos principales: `index.html`, `app.js`, `styles.css`, `sw.js`, `manifest.json`.
- Service Worker: caché `mi-garaje-shell-v5`.
- Ya existen variables CSS y soporte parcial para tema oscuro según el sistema, pero no había selector persistente de tema en Ajustes.
- Ajustes locales: `garage-app-settings-v1`. Mantener esta clave y añadir propiedades compatibles.
- Los datos de vehículos, registros, avisos y adjuntos se almacenan localmente. Las copias JSON deben seguir siendo importables.
- Las notificaciones actuales se comprueban al abrir o recuperar la app. No se debe prometer ejecución fiable con la PWA cerrada sin Push/backend o integración nativa.

## Fase 1 — experiencia visual y navegación

| ID | Entrega | Alcance y aceptación |
|---|---|---|
| 1.1 | Sistema visual verde | Tokens de marca, estados, formularios y controles coherentes. No cambia la lógica ni los datos. |
| 1.2 | Tema claro / oscuro / sistema | Preferencia persistente; sistema sigue `prefers-color-scheme`; revisar todos los componentes y contraste. |
| 1.3 | Logo e iconografía | Preparar tres propuestas SVG; no sustituir iconos instalables hasta elegir diseño. |
| 1.4 | Navegación atrás | Mantener barra inferior; atrás cierra primero modal y después vuelve a la vista anterior. |
| 1.5 | Orden de bloques | Arrastrar y soltar con alternativa accesible; persistir solo el orden. |

## Fase 2 — datos, documentos y seguridad

- Copias de seguridad: validar esquema, vista previa, exportación completa, importación segura, recuperación ante errores y valorar cifrado local.
- Auditoría de almacenamiento: IndexedDB/localStorage, adjuntos, límites y privacidad.
- Documentos inteligentes: extraer texto y fechas de ficha técnica, seguro e impuesto; exigir confirmación humana antes de crear avisos.
- Filtro global por vehículo: sincronizar Inicio, Historial, Gastos y ficha sin cambiar IDs.
- Privacidad/legal: inventariar datos, almacenamiento, cookies, terceros y textos informativos. No afirmar cumplimiento legal sin revisar el tratamiento real.

## Fase 3 — capacidades avanzadas

- Notificaciones en segundo plano: comparar Web Push con backend y tareas nativas Android; documentar límites de PWA.
- Imágenes y enlaces externos: decidir tratamiento de fondos/imagenes y mostrar aviso antes de abrir webs externas.
- Sincronización/APK: diseñar autenticación, sincronización y resolución de conflictos antes de migrar datos.

## Guía para otras IA

Antes de editar:
- Leer este documento y consultar el estado actual de la rama y los commits recientes.
- Inspeccionar el archivo completo y sus dependencias; no confiar solo en resúmenes de conversación.
- No revertir commits ajenos ni sobrescribir cambios no relacionados.
- Si varias IA trabajan en paralelo, separar archivos o entregas y acordar una rama de integración.

Al implementar:
- Mantener compatibilidad con navegadores actuales y el patrón de eventos existente cuando proceda.
- Escapar valores dinámicos insertados en HTML y no usar `innerHTML` con contenido no confiable.
- Añadir claves nuevas con valores por defecto; no modificar claves antiguas.
- Las funciones de arrastrar deben ofrecer alternativa por teclado y persistir solo el orden.
- No añadir permisos, endpoints, trackers ni librerías sin justificación.

Al entregar:
- Indicar archivos modificados, comportamiento, limitaciones y pruebas.
- Incluir SHA del commit y enlaces.
- Actualizar el registro de cambios.

## Orden inmediato

1. Registrar y mantener este documento de coordinación.
2. Aplicar identidad verde y selector de tema persistente.
3. Probar los tres modos y el almacenamiento de preferencia en navegador y Android.
4. Mejorar desplegables según longitud de lista: select nativo para listas cortas y búsqueda auxiliar para listas largas.
5. Dejar las tres propuestas de logo pendientes hasta que el usuario las pueda revisar.
6. Implementar navegación atrás y orden de bloques.
7. Ejecutar regresión: vehículos, historial, combustible, gastos, documentos, copias y agenda.

## Registro de cambios

| Fecha | Estado | Cambio | Commit |
|---|---|---|---|
| 2026-12-06 | Implementado en GitHub; pendiente de prueba en dispositivo | Plan de trabajo y coordinación entre IA | `91e06440d0afde1f895e9c15d067bdd476a73480` |
| 2026-12-06 | Implementado en GitHub; pendiente de prueba en dispositivo | Identidad verde, selector claro/oscuro/sistema, colores PWA y caché v6 | `84115af2`, `9f15febc`, `f4e0bd91`, `ce1b59da`, `ba079772` |
| 2026-12-06 | Implementado en GitHub; pendiente de prueba en dispositivo | Buscador auxiliar en desplegables con 12 o más opciones; estilos y caché v7 | `38442d42`, `79cb6f1a`, `43526b86` |
| 2026-12-06 | Implementado en GitHub; pendiente de prueba en Android y navegador | Navegación atrás: historial de vistas y cierre prioritario de diálogos | `2749e3b4`, `b2cf455b` |
| Pendiente | En espera de revisión del usuario | Tres propuestas de logo | — |


## Incidencia de navegación atrás — 2026-12-06

- Reporte: el botón atrás no navegaba, aparecía también en Inicio y el gesto Android cerraba la PWA.
- Corrección aplicada en `app.js`: pila interna explícita de vistas, estado inicial marcado siempre con `garageApp`, sincronización al recibir `popstate` y retorno a Inicio como fallback controlado.
- La cabecera ya condiciona la flecha con `hidden` cuando `view === 'i'`; se conserva esa regla.
- Service Worker actualizado a `mi-garaje-shell-v11` para forzar la descarga de los recursos de interfaz.
- Pendiente de validación real en Android: navegación entre pestañas, gesto atrás, cierre de modal y ocultación de flecha en Inicio. No declarar resuelto hasta recibir confirmación del usuario.


## Personalización del orden de bloques — 2026-12-06

- Implementación publicada en `app.js`: nueva preferencia local `mi-garaje-block-order-v1` separada de los datos de vehículos y gastos.
- Se añade un modo «Organizar bloques» en Inicio, Vehículos y Gastos, con controles de arrastre y botones para subir/bajar. Se puede restaurar el orden original de cada sección.
- Las preferencias se guardan por sección en el dispositivo. Los bloques nuevos que no existan en una configuración guardada se conservan al final.
- Los vehículos utilizan su identificador interno como clave de orden; no se modifican sus registros ni identificadores.
- Archivos modificados: `app.js`, `styles.css`, `sw.js`.
- Validación realizada: comprobación sintáctica de `app.js` correcta; pendiente de prueba funcional en navegador y Android (arrastre, flechas, persistencia al cambiar de pestaña y restauración).
- Commits: `bf79d59f` (primera implementación), `4634a241` (claves estables y restauración), `17b602ba` (estilos), `0cdc3fc9` (caché v12).


## Corrección del organizador de bloques — 2026-12-06

- Incidencia comunicada: el usuario no veía el botón «Organizar bloques».
- Causa identificada: la primera versión solo creaba la barra si encontraba un contenedor de bloques; además, los selectores de tarjetas y bloques eran demasiado restrictivos.
- Corrección en `app.js`: la barra de organización se inserta siempre en Inicio, Vehículos y Gastos; se amplía la detección de bloques del Inicio y se hace más robusta la identificación de tarjetas de vehículos. Si una sección no tiene bloques, el botón indica el motivo en vez de desaparecer.
- Caché del Service Worker actualizada a v13.
- Validación: sintaxis de JavaScript correcta y presencia de los controladores de organización/arrastre/restauración comprobada. Pendiente de confirmación visual y prueba de interacción en el dispositivo del usuario.
- Commits: `6d1525a3` (corrección app.js), `dcd6253e` (caché v13).


## Ajustes visuales del organizador — 2026-12-06

- Incidencias comunicadas: texto blanco poco legible en los botones de la barra y controles de movimiento parcialmente tapados en bloques con imágenes.
- Corregido el contraste de los botones secundarios de la barra para usar el color de texto del tema (`var(--tx)`).
- Controles de movimiento elevados en la pila visual, con fondo, borde, área táctil mayor y separación del contenido; se evita que queden por debajo de imágenes o tarjetas.
- Caché actualizada a v14.
- Pendiente de confirmación visual en Android.
- Commits: `91c542d1`, `1c4e69e8`.


## Segunda corrección visual del organizador — 2026-12-06

- El usuario confirma que los primeros ajustes no cambiaron el resultado visible.
- Se fuerzan estilos de alto contraste para la barra y los controles (fondo verde sólido y texto blanco), evitando reglas generales que pudieran sobrescribirlos.
- Los controles de cada bloque reciben posición, nivel de apilamiento, borde y fondo opaco explícitos; se fuerza `overflow: visible` en los contenedores del organizador para que no queden recortados.
- Caché del Service Worker actualizada a v15.
- Pendiente de confirmación visual en el dispositivo.
- Commits: `e33e576f`, `9dbf4bdb`.


## Identificación visible de versión — 2026-12-06

- Se actualiza el número comercial visible de Mi Garaje de 4.5 a 4.6.0.
- Se añade identificador de compilación 16 junto al nombre de la app y en Ajustes > Aplicación para que el usuario pueda comprobar si recibió la actualización.
- Se actualiza el nombre del manifiesto PWA y la caché del Service Worker a `mi-garaje-shell-v16`.
- Archivos: `index.html`, `app.js`, `manifest.json`, `sw.js`.
- Commits: `f852d600`, `a9638aa5`, `4ec666f6`, `e554ff51`.
- Esta identificación permite confirmar la versión cargada, pero no corrige por sí misma la incidencia visual del organizador; esa queda pendiente de diagnóstico específico.


## Corrección del arrastre y ancho de controles — 2026-12-06

- Incidencia: el movimiento manual no detectaba de forma fiable el bloque de destino, y la barra de controles se extendía a todo el ancho de la tarjeta.
- `app.js`: el arrastre ahora inspecciona los elementos situados bajo el puntero y excluye la tarjeta que se está moviendo; captura el puntero y finaliza también ante `pointercancel` para mejorar el comportamiento táctil.
- `styles.css`: los controles pasan a ocupar el ancho intrínseco de sus botones (`inline-flex` / `max-content`), manteniendo el contraste y el tamaño táctil.
- `sw.js`: caché incrementada a `mi-garaje-shell-v17` para que la PWA solicite los recursos actualizados.
- No se modifica la clave `mi-garaje-block-order-v1` ni se borran preferencias guardadas.
- Pendiente de validación real en el dispositivo: probar arrastre con dedo, botones subir/bajar y ancho visual de la barra.

## Ajuste de organización: bloque de vehículos fijo y arrastre fluido — 2026-12-06

- El bloque superior del escaparate de vehículos en Inicio (`showroom`) queda fijo en primera posición: no muestra controles, no se puede arrastrar ni desplazar con flechas.
- El orden guardado se aplica únicamente a los bloques móviles; el escaparate siempre se coloca al principio incluso si existía una preferencia anterior que lo situaba en otra posición.
- El arrastre utiliza una animación FLIP breve para que los bloques acompañen visualmente el cambio de posición y mejora el aspecto del elemento seleccionado.
- Los botones subir/bajar se deshabilitan en los límites y no permiten atravesar el bloque fijo.
- Caché del Service Worker incrementada a `mi-garaje-shell-v18`.
- No se modifica ni elimina ningún dato de negocio ni la preferencia persistida; las preferencias antiguas se respetan para los bloques que siguen siendo movibles.
- Pendiente de validación táctil en Android.

## Arrastre directo con el dedo — 2026-12-06

- Se cambia el modelo de movimiento: al iniciar el gesto, la tarjeta se separa del flujo y sigue la coordenada real del puntero mediante `translate3d`, sin interpolación ni animación que la retrase.
- Un marcador mantiene el hueco de origen y se desplaza entre los bloques al cruzar sus zonas; al soltar, la tarjeta ocupa ese hueco y se guarda el orden.
- La tarjeta flotante ignora los eventos de hit-testing para que el bloque de destino se detecte debajo del dedo.
- Se conserva el escaparate de vehículos como bloque fijo e inamovible.
- Se actualiza la caché del Service Worker a `mi-garaje-shell-v19`.
- No se modifican registros ni claves de datos; solo se guarda el orden al terminar el gesto.
- Validación: sintaxis de JavaScript comprobada; pendiente prueba táctil real en Android.
- Commits: `0c8339c7` (`app.js`), `1cc251c1` (`styles.css`), `3bbd2aff` (`sw.js`).


## Ajuste de arrastre y bloque inicial — 2026-12-06

- Se fuerza el primer bloque del Inicio (escaparate de vehículos) como bloque fijo por posición, independientemente de las clases que tenga; se eliminan de forma explícita todos sus controles de organización y no entra en el flujo de arrastre.
- El arrastre actualiza la tarjeta mediante `requestAnimationFrame` y transformación acelerada, agrupando los eventos del puntero por frame para reducir trabajo de layout.
- Se preservan temporalmente las variables CSS heredadas del contenedor mientras la tarjeta flota fuera de su padre, evitando cambios de estilo durante el gesto.
- Se conserva el marcador de destino y el orden guardado; no se modifican datos de vehículos ni gastos.
- Caché del Service Worker: `mi-garaje-shell-v20`.
- Validación: sintaxis JS comprobada; pendiente prueba táctil real en Android. La sensación final de seguimiento debe confirmarse en el dispositivo.
- Commits: `a5868876` (`app.js`), `33781bdd` (`styles.css`), `9d5993e8` (`sw.js`).


## Organizador trasladado a Ajustes — 2026-12-06

- Se elimina el botón permanente «Organizar bloques» de Inicio, Vehículos y Gastos.
- Se añade Ajustes → Personalización con accesos para organizar Inicio, Vehículos y Gastos.
- Al elegir un apartado se abre esa vista directamente en modo organización; los controles de mover/arrastrar solo aparecen durante ese modo.
- Se añade «Terminar» y «Restaurar orden» en la vista activa.
- Se mantiene el escaparate de vehículos de Inicio fijo y sin controles; se conserva el orden guardado.
- No se modifican datos de vehículos, repostajes, gastos ni documentos.
- Caché: `mi-garaje-shell-v21`. Sintaxis JS comprobada; pendiente prueba visual en Android.
- Commits: `f97ab2b9` (`app.js`), `c2a6aa03` (`styles.css`), `2b05197e` (`sw.js`).


## Ajustes del organizador en Personalización — 2026-12-06

- El acceso para iniciar la organización aparece exclusivamente en Ajustes → Personalización.
- Se retira la barra con botones de las pantallas Inicio, Vehículos y Gastos; durante la organización solo quedan las asas de los bloques editables.
- «Terminar organización» y «Restaurar orden» se gestionan desde Ajustes, conservando el grupo activo.
- Los accesos se muestran de forma condicional: Inicio y Gastos solo si su contenido tiene más de un bloque/sección; Vehículos solo si hay más de un vehículo. Así no aparecen opciones donde no hay nada que reordenar.
- El escaparate de Inicio continúa fijo y sin controles. No se modifican datos de negocio ni órdenes guardadas salvo cuando el usuario restaura expresamente.
- Caché: `mi-garaje-shell-v22`. Sintaxis JS comprobada; pendiente prueba visual Android.
- Commits: `a8cc4b31` (`app.js`), `121f4de6` (`styles.css`), `58e04ed0` (`sw.js`).


## Correcciones del organizador — 2026-12-06

- Se corrige el recuento de bloques de Inicio para que la opción «Organizar Inicio» aparezca en Ajustes cuando existen varios bloques; el recuento ya no depende de una expresión regular escapada incorrectamente.
- «Terminar organización» y «Restaurar orden» ahora fuerzan el render de Ajustes incluso si el usuario ya está en esa vista; antes `go('a')` no renderizaba si la vista actual ya era Ajustes.
- Gastos: el organizador agrupa cada sección identificada por su encabezado y separa además el bloque histórico de combustible, en lugar de agrupar el contenido bajo solo los encabezados directos detectados. Cada grupo tiene clave estable derivada del título.
- Se preservan los datos de negocio y las preferencias de orden existentes; las claves antiguas no coincidentes simplemente quedan como preferencias huérfanas y los nuevos bloques se añaden al final.
- Caché: `mi-garaje-shell-v23`. Sintaxis JS comprobada; falta validar el flujo en Android.
- Commits: `1f6622d5` (`app.js`), `7189ecc5` (`sw.js`).


## Finalización del organizador — 2026-12-06

- El botón de Ajustes cambia a «Guardar y terminar» para dejar clara la acción.
- Se centraliza la finalización en `finishBlockOrganization()`: si hay un arrastre en curso, lo finaliza; guarda explícitamente el orden de la sección activa; desactiva el modo; limpia el estado temporal y vuelve a Ajustes.
- Si el usuario ya está en Ajustes, vuelve a renderizar igualmente, evitando que una navegación a la misma vista deje la interfaz sin actualizar.
- Versión de aplicación: `4.7.1`, compilación `25`; nombre PWA actualizado y caché del Service Worker `mi-garaje-shell-v24`.
- Validación: sintaxis de JavaScript comprobada. Pendiente comprobar el flujo táctil y la finalización real en Android.
- Commits: `4ad990e6` (`app.js`), `14e03f23` (`index.html`), `04478758` (`manifest.json`), `1a31f4e5` (`sw.js`).


## Mantener organización activa tras mover bloques — 2026-12-06

- Causa: `initBlockOrdering()` reconstruía los contenedores de Vehículos y Gastos en cada llamada. Después del primer movimiento, los bloques ya no eran hijos directos de `#m`, por lo que la detección fallaba y desaparecían los controles.
- Corrección: las ramas de Vehículos y Gastos reutilizan primero sus contenedores `.vehicles-order-list` y `.expenses-order-list` existentes; solo los crean cuando aún no existen en una vista recién renderizada.
- La organización permanece activa después de cada movimiento manual o arrastre; solo termina al pulsar «Guardar y terminar».
- Versión `4.7.2`, compilación `26`; caché Service Worker `mi-garaje-shell-v25`.
- Validación: sintaxis JS comprobada; pendiente prueba en Android para confirmar varios movimientos consecutivos.
- Commits: `d073dccf` (`app.js`), `4e4b9556` (`index.html`), `9da0da65` (`manifest.json`), `60d7f531` (`sw.js`).


## Corrección definitiva del modo de organización — 2026-12-06

- Causa identificada en la ruta de reordenación: tras cada movimiento, `moveOrderItem()` llamaba a `initBlockOrdering()`, una inicialización completa que reconstruía/aplicaba la estructura y podía hacer desaparecer el modo/controles. El final del arrastre hacía lo mismo.
- Corrección: el movimiento manual y el fin del arrastre ya no reinicializan el organizador. Guardan el orden y actualizan únicamente el estado disabled de las flechas en los controles existentes. El modo permanece activo para realizar movimientos consecutivos.
- Se mantiene la animación FLIP del movimiento manual y no se cambia el orden del escaparate fijo de Inicio.
- Versión `4.7.4`, compilación `28`, caché `mi-garaje-shell-v28`.
- Sintaxis JS comprobada con `new Function(app)`; pendiente prueba real en Android.
- Commits: `911d4c8a` (`app.js`), `3e3fa46a` (`index.html`), `5b55fe46` (`manifest.json`), `9dfe3fc1` (`sw.js`).


## Restauración del diseño original — Mi Garaje 4.7.5 (2026-12-06)

- Se incorpora la acción «Restaurar diseño original» dentro de Ajustes → Personalización mientras se organiza una sección.
- La restauración elimina únicamente la preferencia de orden de la sección activa en `mi-garaje-block-order-v1`; no modifica vehículos, gastos, historial, documentos ni otros datos.
- Se reconstruye la vista afectada desde el orden estructural definido por la aplicación y después se vuelve a Ajustes.
- Se mantienen intactas las preferencias de orden de las otras secciones.
- Versión visible: 4.7.5, compilación 29; caché del Service Worker: v29.
- Se corrigió también la expresión regular del Service Worker para identificar correctamente archivos `.js` y `.css` en la estrategia de actualización de recursos.
- Validación realizada: sintaxis de JavaScript comprobada con `new Function`; pendiente prueba funcional en Android.
- Commit de `app.js`: `1d2c3540`.


## Animaciones al desplazarse — Mi Garaje 4.7.6 (2026-12-06)

- Se extiende el lenguaje de animación de los títulos de Inicio a bloques, tarjetas y datos al entrar y salir del área visible durante el desplazamiento.
- Efecto: aparición con desplazamiento vertical suave y opacidad, sin bloquear el scroll ni cambiar datos o estructura.
- Se utiliza IntersectionObserver para activar la animación al entrar en pantalla y permitir que se repita al volver a desplazarse.
- Se respeta `prefers-reduced-motion`; si el dispositivo solicita movimiento reducido, no se animan los elementos.
- Versión visible: 4.7.6, compilación 30; caché Service Worker v30.
- Validación: sintaxis de JavaScript comprobada; pendiente prueba visual y de rendimiento en Android.
- Commit de `app.js`: `d7c750dd`.


## Animaciones globales de desplazamiento — Mi Garaje 4.7.7 (2026-12-06)

- Se amplía la animación de aparición al entrar/salir del área visible a botones, campos, enlaces, controles del calendario, chips, paneles, tarjetas de documentos y elementos de resumen.
- Se evita animación duplicada de controles contenidos en tarjetas o paneles, así como de los controles del organizador de bloques.
- Se mantiene IntersectionObserver, sin interceptar ni retrasar la interacción; la animación es de opacidad y desplazamiento vertical breve.
- Se respeta `prefers-reduced-motion`.
- Versión visible: 4.7.7, compilación 31; caché Service Worker v31.
- Validación: sintaxis JS comprobada; pendiente prueba visual y de rendimiento en Android.
- Commit de `app.js`: `98eda59d`.


## Filtro global por vehículo — Mi Garaje 4.7.9 (2026-12-06)

- Se unifica la selección de vehículo mediante un selector común visible en Inicio, Historial, Agenda y Gastos.
- La selección se conserva al cambiar de sección y al cerrar/reabrir la PWA mediante la preferencia local independiente `mi-garaje-vehicle-filter`; no se añade a los registros ni a las copias JSON.
- Inicio filtra los importes, kilómetros, avisos y últimos movimientos del vehículo seleccionado. El escaparate visual de vehículos permanece completo para no perder el acceso a la flota.
- Historial y Gastos comparten el mismo vehículo activo. Agenda filtra registros y recordatorios asociados.
- Abrir la ficha de un vehículo activa ese vehículo como filtro global. Los formularios de nuevos registros priorizan el vehículo seleccionado.
- La opción «Todos los vehículos» restaura la vista agregada.
- No se modifican IDs, registros, archivos adjuntos ni el esquema de almacenamiento de negocio.
- Versión visible: 4.7.9, compilación 33; caché Service Worker v33.
- Validación de sintaxis y prueba funcional en Android: pendientes. No se declara verificado en dispositivo real.


## Copias de seguridad reforzadas — Mi Garaje 4.7.16 (2026-12-06)

- La importación muestra un resumen de vehículos, movimientos, avisos por kilometraje, recordatorios y documentos antes de pedir confirmación.
- La validación comprueba los registros y el formato Base64 de cada adjunto antes de aceptar la copia.
- Los adjuntos se preparan en memoria antes de sustituir los datos. Su restauración se realiza en una única transacción de IndexedDB; si falla, la transacción conserva los documentos anteriores y se revierte el cambio de datos principales.
- Al editar manualmente el JSON después de cargarlo, se invalida la confirmación previa y se exige revisar de nuevo.
- Se mantienen las claves y estructuras de almacenamiento existentes; no se modifican datos durante la actualización.
- Versión visible: 4.7.16, compilación 40; caché Service Worker v40.
- Validación realizada: sintaxis JavaScript correcta y presencia de los controles de vista previa/restauración atómica. Pendiente prueba funcional con una copia real en navegador y Android, incluyendo adjuntos y copia antigua.
- Commits: `866ea072` (`app.js`), `729f2234` (`index.html`), `47a18ac8` (`manifest.json`), `315e91df` (`sw.js`).


## Copias de seguridad sin edición manual — Mi Garaje 4.7.17 (2026-12-06)

- Se elimina el área de texto que permitía pegar o modificar manualmente el JSON de una copia.
- La restauración solo acepta archivos seleccionados mediante el control de archivo; el contenido queda en memoria y no se ofrece como texto editable.
- La aplicación valida el archivo al seleccionarlo, muestra un estado de carga y exige revisar el resumen antes de habilitar la confirmación final.
- Se conserva la exportación JSON, la vista previa, la validación estricta y la restauración atómica de adjuntos con reversión del estado principal ante errores.
- No se cambia el formato de copia ni las claves/esquemas de almacenamiento; no se modifican los datos existentes al actualizar.
- Versión visible: 4.7.17, compilación 41; caché Service Worker v41.
- Pruebas pendientes: exportar una copia nueva, seleccionarla, comprobar vista previa y confirmar restauración; verificar vehículos, movimientos, recordatorios y adjuntos.


## Refuerzo de actualización del JavaScript — Mi Garaje 4.7.18 (2026-12-06)

- Se añade versionado explícito a la URL de `app.js` (`app.js?v=42`) para evitar que el navegador reutilice una copia HTTP antigua del código.
- El Service Worker v42 incluye y precarga exactamente esa URL versionada.
- Se mantienen la eliminación del editor JSON, la importación mediante archivo, la validación previa y la restauración atómica.
- No se modifican claves, esquemas ni registros locales.
- Prueba pendiente: actualizar la PWA y comprobar que el cuadro de edición JSON ya no aparece.


## Copias cifradas locales y exportación con clave de recuperación — 2026-12-06

- Versión 4.7.19 · compilación 43.
- Las copias internas se guardan en OPFS (almacenamiento privado del origen) y se cifran con AES-256-GCM.
- Cada copia interna utiliza una clave aleatoria no exportable almacenada en IndexedDB; cada nueva copia genera una clave distinta. La retención es de cinco copias.
- Antes de restaurar, se crea una copia preventiva cifrada. La restauración conserva la validación existente y el reemplazo transaccional de adjuntos.
- Exportación externa en dos archivos: `.mgbak` cifrado y `.mgkey` con clave de recuperación aleatoria. Ambos son necesarios para restaurar en otro dispositivo.
- Se mantiene la importación de copias JSON antiguas para compatibilidad.
- Limitación: OPFS e IndexedDB pertenecen al almacenamiento del navegador/origen; borrar los datos del navegador o desinstalar puede eliminar las copias internas y sus claves. La exportación externa es imprescindible para conservar una copia fuera del dispositivo.
- La clave de recuperación se descarga sin contraseña; debe guardarse de forma privada y separada de la copia cifrada. Quien tenga ambos archivos podrá recuperar los datos.
- La clave local no está respaldada por hardware ni protege frente a código malicioso ejecutado en el mismo origen. El cifrado protege los archivos almacenados y detecta modificaciones del contenido, pero no es un antivirus.
- Pruebas automáticas realizadas: sintaxis JavaScript correcta. Pendiente de prueba real en Android/Chrome: crear, listar, restaurar, eliminar, exportar/importar el par de recuperación, retención de cinco copias y restauración de un JSON antiguo.


# Plan permanente de seguridad y privacidad

Este plan es transversal a todas las funcionalidades presentes y futuras de Mi Garaje. Debe revisarse antes de introducir cambios que afecten a almacenamiento, documentos, importación/exportación, permisos, red, notificaciones o actualizaciones.

## Principios obligatorios

- Preservar los datos existentes: ninguna actualización debe borrar, reinicializar ni sobrescribir registros de negocio.
- Toda operación destructiva o de sustitución debe ser explícita, explicada y confirmada por el usuario.
- Validar y verificar las copias antes de confiar en ellas; probar la recuperación de forma controlada.
- Proteger los datos y documentos frente a corrupción, errores de almacenamiento y contenido malicioso.
- Mantener el almacenamiento local y no transmitir datos personales sin consentimiento informado.
- El Service Worker solo puede almacenar recursos estáticos permitidos; nunca datos de negocio, formularios POST, cargas ni archivos privados.
- No publicar cambios que afecten a datos sin pruebas de conservación, integridad de copias y recuperación ante fallos.

## Fases del plan

1. **Auditoría de seguridad:** inspección de código, almacenamiento, validación, XSS/inyección, archivos, permisos, dependencias, red, PWA y Service Worker. Registrar hallazgos con severidad y evidencia, sin alterar datos.
2. **Protección del almacenamiento:** endurecer escrituras, detectar fallos y corrupción, preservar datos ante cuotas/errores y diseñar recuperación compatible con el esquema existente. Evaluar cifrado local sin bloquear acceso ni provocar pérdida de claves.
3. **Copias de seguridad:** verificar integridad, estructura, correspondencia de claves, límites de tamaño y recuperabilidad; mejorar estado de última copia y avisos de fallo; ensayar restauraciones controladas.
4. **Protección frente a ataques:** revisar XSS, inyección HTML/DOM, carga y tratamiento de archivos, dependencias, recursos externos y política CSP.
5. **Actualizaciones seguras:** garantizar instalación completa del shell, migraciones compatibles, no interferencia con escrituras y recuperación ante una versión defectuosa.
6. **Privacidad y control:** documentar datos, almacenamiento, permisos, exportación, eliminación y cualquier futura transmisión; pedir consentimiento antes de conectar servicios externos.
7. **Pruebas y documentación continua:** mantener una matriz de pruebas de seguridad y recuperación, actualizarla en cada funcionalidad relevante y registrar versión, evidencias y limitaciones.

## Fase 1 — Auditoría inicial de Mi Garaje 4.7.19, compilación 43

**Alcance:** inspección estática del repositorio Akaichi6/mi-garaje-pwa, rama main, sin cambios en app.js, datos locales ni comportamiento de la aplicación. Esta revisión no equivale a una auditoría de penetración ni a pruebas en todos los navegadores.

### Evidencia revisada

- index.html: shell, recursos externos, metadatos de privacidad y carga del JavaScript.
- app.js: inicialización y persistencia principal, construcción de interfaz, importación, adjuntos, notificaciones y rutinas de copia/restauración.
- sw.js: alcance de interceptación, caché y ciclo de actualización.
- manifest.json: identidad y alcance de la PWA.
- Historial de implementación de copias protegidas en este documento.

### Hallazgos iniciales

| ID | Severidad | Hallazgo | Evidencia / riesgo | Acción propuesta |
|---|---|---|---|---|
| AUD-01 | Alta | La función central save() devuelve false si falla localStorage.setItem('garage', ...), pero hay operaciones que llaman a save() y continúan cerrando formularios/renderizando sin comprobar el resultado. | Ante cuota agotada, almacenamiento denegado o error de serialización, el usuario podría creer que un cambio se guardó cuando no se persistió. | Auditar todos los puntos de escritura y hacer que cada operación confirme el guardado antes de cerrar o mostrar éxito; no cambiar el esquema de datos. |
| AUD-02 | Alta | La restauración escribe primero garage y luego reemplaza adjuntos en IndexedDB; intenta rollback, pero silencia cualquier error del propio rollback y después muestra un mensaje que asegura que los datos anteriores se conservaron. | Si falla también la reversión de localStorage, el estado puede quedar inconsistente y el mensaje sería incorrecto. Además, la copia preventiva solo se exige cuando OPFS está disponible. | Diseñar una restauración transaccional coordinada/recuperable y mensajes que distingan rollback confirmado de fallo de recuperación. No modificar hasta diseñar y probar. |
| AUD-03 | Media | validBackup() comprueba principalmente que existan arrays/IDs y que los adjuntos tengan un Data URL Base64 con ID no repetido; la validación de estructura y límites es superficial. | Un archivo externo con campos inesperados, tipos inválidos, IDs duplicados en registros o tamaños excesivos puede superar parte de la validación y causar fallos o datos incoherentes. | Definir esquema versionado, límites razonables, validación de tipos/campos/fechas/relaciones y duplicados antes de importar. Mantener compatibilidad con copias antiguas. |
| AUD-04 | Media | La aplicación usa innerHTML para renderizar vistas, modales y vistas previas dinámicas. Existe esc() que codifica &, <, >, comillas dobles y safeImage() restringe imágenes a formatos raster Base64 permitidos; aun así, el uso de HTML dinámico requiere revisión contextual completa. | Un único valor no escapado en contexto HTML/atributo podría abrir una vía XSS almacenada. La búsqueda estática no ha confirmado una explotación concreta. | Auditar todos los puntos de inserción y sus contextos; preferir textContent/DOM seguro para datos no confiables y añadir pruebas XSS con cadenas de prueba inocuas. |
| AUD-05 | Media | index.html no declara una Content Security Policy (CSP). Carga Google Fonts desde un dominio externo y la aplicación usa numerosos estilos dinámicos. | No hay una capa adicional del navegador que limite la ejecución/carga de recursos si apareciera una inyección. Una CSP requiere adaptar cuidadosamente los estilos y recursos actuales. | Diseñar e introducir CSP por etapas, empezando en modo de informe/prueba cuando sea viable; definir explícitamente orígenes permitidos y evitar unsafe-eval. |
| AUD-06 | Media | Los datos operativos principales de garage se guardan en localStorage sin cifrado; los adjuntos se guardan en IndexedDB. El cifrado AES-GCM de Build 43 protege las copias, no el almacenamiento activo. | Cualquier script ejecutado en el mismo origen puede acceder a los datos activos; el cifrado de copias no protege frente a XSS ni frente a código malicioso del mismo origen. | Mantener esta limitación documentada y evaluar cifrado local con modelo de claves y recuperación antes de implementarlo. No añadir cifrado que pueda hacer irrecuperables los datos. |
| AUD-07 | Baja | La exportación usa nombres .mgbak y .mgkey con contenido JSON y MIME application/json; en algunos gestores de descarga se muestran sufijos .json añadidos. | Puede generar confusión de formato, aunque la importación actual reconoce el contenido por su estructura y no depende únicamente de la extensión. | Revisar compatibilidad de nombres/extensiones en Android y escritorio; aclarar instrucciones sin cambiar el formato de copia sin versionado. |
| AUD-08 | Positivo | El Service Worker limita la interceptación a GET del mismo origen, HTTPS/localhost y rutas del shell declaradas; excluye POST y recursos externos. | Reduce el riesgo de cachear operaciones o datos de negocio. | Mantener la lista permitida explícita y añadir pruebas de no-cache para datos, archivos y peticiones no GET. |
| AUD-09 | Positivo | La carga de imagen de vehículo se restringe mediante safeImage() a Data URLs raster PNG/JPEG/WebP/GIF en Base64. | Evita aceptar SVG u otros esquemas como imagen almacenada por esa vía. | Mantener la lista cerrada y validar también tamaño/dimensiones al procesar imágenes. |
| AUD-10 | Positivo | La copia interna usa AES-256-GCM, IV aleatorio, datos autenticados asociados al ID y claves CryptoKey no exportables guardadas en IndexedDB; la exportación externa requiere una clave aleatoria de 32 bytes separada. | Aporta confidencialidad e integridad a los archivos de copia, con la limitación de que la clave local depende del mismo almacenamiento del navegador. | Mantener el diseño y completar pruebas de manipulación, pérdida de clave, retención y recuperación en dispositivos reales. |

### Estado de la auditoría

- Revisión estática inicial completada sobre los archivos indicados.
- No se ha modificado código ni datos de usuario durante esta fase.
- No se ha realizado todavía análisis dinámico, pruebas automatizadas de XSS, revisión exhaustiva de todas las rutas de save(), inventario completo de dependencias ni prueba en dispositivos/navegadores adicionales.
- Los hallazgos AUD-01 y AUD-02 deben tratarse como prioridad antes de nuevas funcionalidades que amplíen las escrituras o la restauración de datos.
- Próximo trabajo de Fase 1: enumerar todos los puntos de escritura y comprobar cada ruta de guardado; después revisar contextos HTML dinámicos, importación de archivos y dependencias.


### Ampliación de la revisión estática — persistencia y entradas

| ID | Severidad | Hallazgo | Evidencia / riesgo | Acción propuesta |
|---|---|---|---|---|
| AUD-11 | Alta | Si el JSON de `localStorage.garage` no se puede analizar, la inicialización captura el error y asigna un estado vacío a `S`. | La aplicación puede arrancar aparentemente sin vehículos ni movimientos aunque el valor original siga almacenado. Si después se realiza una escritura normal, `save()` podría sustituir el valor dañado original por el estado vacío o parcialmente reconstruido. | Introducir un estado de recuperación bloqueado cuando falle la lectura/validación del almacén principal; no permitir escrituras hasta que el usuario exporte o recupere los datos. No limpiar ni sobrescribir el valor original automáticamente. |
| AUD-12 | Alta | Se han identificado múltiples operaciones CRUD que no comprueban el booleano devuelto por `save()`. | Entre otras, guardar vehículo, eliminar vehículo, guardar/eliminar movimientos, guardar/eliminar recordatorios y guardar/eliminar avisos por kilometraje continúan cerrando o redibujando aunque falle la persistencia. El importador de historial sí comprueba `if(!save()) return`, lo que demuestra que puede gestionarse el resultado. | Centralizar las mutaciones con patrón seguro: preparar cambio, persistir, confirmar interfaz/efectos solo si la escritura termina correctamente; en caso contrario restaurar el estado en memoria. |
| AUD-13 | Alta | El guardado de documentos escribe cada adjunto en IndexedDB de forma secuencial; si hay varios y falla una escritura intermedia, los anteriores pueden quedar guardados parcialmente. | La operación no usa una transacción única para todo el lote ni limpia explícitamente los adjuntos creados antes del error. | Guardar el lote completo en una única transacción IndexedDB y asociar la actualización de recordatorios con una estrategia recuperable. |
| AUD-14 | Alta | La eliminación de un vehículo intenta borrar sus adjuntos antes de persistir la eliminación del vehículo y sus registros; si falla el borrado de adjuntos, captura el error y continúa con la eliminación principal. | Puede producirse una eliminación parcial: algunos documentos desaparecen y otros quedan huérfanos, incluso si la escritura de `garage` falla. | Convertir la eliminación en operación coordinada con comprobación de cada paso y compensación; no continuar si falla una fase. Exigir copia preventiva/confirmación reforzada cuando corresponda. |
| AUD-15 | Media | La validación de copias no aplica límites de tamaño total, número de registros/adjuntos, longitud de campos ni validación semántica de relaciones entre vehículo, movimientos y documentos. | Una copia muy grande o con estructuras formalmente válidas pero incoherentes puede consumir memoria, superar cuota o generar referencias huérfanas. | Definir límites compatibles con el uso real y validar tipos, fechas, IDs únicos y referencias antes de habilitar la restauración. |
| AUD-16 | Positivo con seguimiento | La búsqueda estática localizó 15 usos de `innerHTML`; en las rutas revisadas de importación de historial, vista previa de copias y ficha imprimible se escapan los valores dinámicos o se limitan a datos controlados. | No se ha confirmado una vulnerabilidad XSS explotable en esos puntos revisados. Aún falta revisar exhaustivamente todas las funciones de renderizado y el contenido de `hL()`. | Mantener pruebas XSS inocuas para entradas de usuario y priorizar `textContent`/DOM seguro cuando no sea necesario generar HTML. |

### Resultado adicional sobre superficie de ataque

- Búsqueda estática en `app.js`: no se encontraron llamadas a `fetch(`, `XMLHttpRequest`, `eval(` ni `new Function`.
- `index.html` no carga bibliotecas JavaScript de terceros; sí solicita Google Fonts desde `fonts.googleapis.com` y `fonts.gstatic.com`.
- No se declara una CSP en el HTML.
- La ficha imprimible utiliza `document.write()`, pero el HTML se construye escapando los campos textuales y restringiendo la imagen con `safeImage()`; debe mantenerse bajo revisión.
- El Service Worker contiene una lista explícita de recursos estáticos y no responde a peticiones POST ni de otros orígenes.
- No se han ejecutado pruebas dinámicas ni de penetración; estos resultados son estáticos y limitados al código inspeccionado.

### Prioridades revisadas de Fase 1

1. AUD-11: impedir que un estado corrupto se interprete como una base vacía editable.
2. AUD-12: hacer que todas las escrituras comprueben el resultado y reviertan el estado en memoria cuando fallen.
3. AUD-13 y AUD-14: coordinar las operaciones de documentos y eliminación de vehículos para evitar estados parciales.
4. AUD-02 y AUD-15: endurecer la restauración y la validación de copias.
5. Completar la revisión contextual de XSS, dependencias, CSP y pruebas dinámicas.

**Estado:** la auditoría estática inicial ha identificado riesgos concretos de persistencia que deben corregirse antes de añadir más funciones que amplíen las operaciones de escritura. No se ha modificado el código de la aplicación ni se han tocado los datos del usuario durante esta revisión.


## Protección ante datos principales ilegibles — Mi Garaje 4.7.20 (compilación 44)

- Se sustituye la carga tolerante que filtraba registros inválidos y podía iniciar con un estado vacío por una validación explícita del almacén `garage`.
- Si el valor guardado existe pero no se puede analizar como JSON o no cumple la estructura mínima esperada, la aplicación activa un modo de protección.
- En modo de protección, la interfaz no muestra una flota vacía como si fuera real: muestra un aviso de bloqueo y evita las acciones de escritura, los cambios de formularios y la importación/restauración que podría sobrescribir el valor original.
- La función central `save()` rechaza escrituras mientras el bloqueo esté activo. El valor original de `localStorage.garage` no se borra ni se reemplaza automáticamente.
- Si no existe todavía la clave `garage` (primera ejecución), se mantiene el comportamiento normal de una instalación nueva.
- Se conserva el formato y las claves de almacenamiento existentes; no se ha realizado ninguna migración ni se han tocado registros del usuario.
- La recuperación guiada desde una copia válida queda pendiente de diseñar y probar; no se permite restaurar desde esta pantalla porque la copia preventiva habitual podría capturar el estado vacío temporal.
- Compilación 44; caché del Service Worker v44; versión visible 4.7.20.
- Verificaciones pendientes: pruebas en Chrome Android con almacenamiento válido, ausente, JSON ilegible, estructura incorrecta, registros incompletos y cuota/permiso denegado. No se afirma todavía una prueba funcional real en dispositivo.


## Corrección AUD-12 — Mi Garaje 4.7.21 (compilación 45)

- La función central `save()` conserva una instantánea del último estado confirmado en `localStorage.garage`. Si la serialización o escritura falla, restaura el estado en memoria a esa instantánea y devuelve `false`.
- Si también falla la recuperación de esa instantánea en memoria, activa el bloqueo de protección de datos para impedir nuevas escrituras.
- Las operaciones de alta, edición y borrado de vehículos, registros, recordatorios y avisos por kilometraje comprueban el resultado de `save()`. No cierran el formulario, no notifican cambios ni muestran éxito si la persistencia falla.
- La finalización de un recordatorio tampoco actualiza la agenda ni muestra confirmación si no se ha guardado.
- La importación de historiales comprueba el guardado y no cierra el flujo ni muestra éxito si falla.
- En la eliminación de un vehículo, primero se persiste el cambio principal y solo después se intenta eliminar sus adjuntos. Si la escritura principal falla, los adjuntos no se borran. La coordinación completamente atómica de registros y adjuntos permanece como trabajo AUD-14.
- Al borrar un documento asociado a un recordatorio, primero se guarda la eliminación del recordatorio; si falla, el archivo permanece.
- El guardado de documentos con caducidad limpia los archivos recién creados si falla el guardado de sus recordatorios. La transacción atómica de lotes de documentos continúa pendiente de AUD-13.
- Se actualizan la versión visible en Ajustes y los metadatos de las copias de seguridad a 4.7.21.
- Verificación estática: sintaxis JavaScript, coherencia de versión/caché y revisión de todas las llamadas a `save()`. No se ha simulado un fallo real de cuota en el dispositivo ni se ha ejecutado una prueba funcional que fuerce el error de almacenamiento.
- No se ha cambiado el esquema de datos ni se ha ejecutado ninguna migración o restauración.


## Corrección AUD-13 — Mi Garaje 4.7.22 (compilación 46)

- Se sustituye el guardado secuencial de adjuntos por `writeFilesAtomically()`, que guarda todos los archivos seleccionados en una única transacción IndexedDB `readwrite`.
- La promesa solo se resuelve cuando termina la transacción completa. Un error de petición o un aborto rechaza la operación; IndexedDB revierte los cambios del lote y no se presenta un guardado parcial como correcto.
- Los recordatorios de caducidad se preparan en memoria, pero solo se añaden al estado principal después de que la transacción de documentos haya terminado correctamente.
- Si falla el guardado de esos recordatorios en `localStorage`, se intenta retirar el lote completo mediante otra transacción IndexedDB. Si esa compensación también falla, la aplicación muestra un aviso explícito y no comunica éxito.
- La eliminación compensatoria de varios archivos también utiliza una única transacción mediante el mismo helper.
- No se cambia el esquema de IndexedDB ni la estructura de los documentos existentes. No se toca ningún archivo ya almacenado durante la actualización.
- Verificación estática: sintaxis de JavaScript, comprobación de que el lote se escribe en una sola transacción y revisión de los caminos de error. No se ha forzado una cuota agotada ni una interrupción real de IndexedDB en el dispositivo.
- La coordinación global entre IndexedDB y `localStorage` no puede ser una transacción ACID común; el flujo usa compensación para los recordatorios. El diseño de operaciones coordinadas de eliminación de vehículos sigue pendiente en AUD-14.
- Se actualiza a 4.7.22, compilación 46, con caché del shell v46.


## AUD-14 — Eliminación coordinada de vehículos y datos asociados — 2026-12-06

- Antes de eliminar un vehículo, se leen sus adjuntos y se conservan temporalmente en memoria para permitir compensación.
- Los adjuntos se eliminan mediante una única transacción de IndexedDB. Si esa transacción falla, no se modifica el vehículo ni sus registros.
- Después se eliminan del estado principal el vehículo, sus movimientos, avisos por kilometraje y recordatorios asociados; solo se confirma la operación si `save()` termina correctamente.
- Si falla el guardado principal, se intenta reinsertar el lote original de adjuntos en una transacción y se restaura el estado anterior en memoria.
- La eliminación de recordatorios asociados evita que queden avisos huérfanos de un vehículo eliminado.
- Limitación: localStorage e IndexedDB son almacenes distintos; no existe una transacción atómica común entre ambos. La compensación cubre errores detectados, pero no un cierre forzado del navegador o pérdida de energía entre ambas operaciones. Ante un fallo de compensación, la app muestra un aviso explícito.
- Pruebas estáticas y prueba real de fallos IndexedDB/localStorage pendientes. No se debe probar eliminando vehículos reales del usuario.


## AUD-15 — Validación reforzada de copias de seguridad — Mi Garaje 4.7.24 (compilación 48)

- Se sustituye la validación mínima de copias por una validación estructural y semántica antes de habilitar la restauración.
- Se comprueban IDs no vacíos y únicos por colección, límites de longitud, estructura de registros y referencias de movimientos, avisos por km, recordatorios y documentos a vehículos existentes.
- Se comprueban relaciones opcionales entre documentos y movimientos, así como los vínculos de recordatorios generados desde documentos.
- Se validan fechas de calendario, campos textuales, fotos de vehículo y la estructura Base64 de cada adjunto.
- Límites de seguridad: archivo JSON hasta 60 MiB; 100 vehículos; 10.000 movimientos; 1.000 avisos por km; 1.000 recordatorios; 100 documentos; 10 MiB por adjunto y 40 MiB acumulados de adjuntos. Los límites son deliberadamente superiores al volumen de datos observado en las copias probadas.
- Se comprueba el tamaño de los archivos seleccionados antes de leerlos en memoria. Las envolturas cifradas se limitan a 85 MiB y el archivo de clave externa a 4 KiB.
- La restauración sigue mostrando un resumen y exige una segunda confirmación; la copia preventiva cifrada continúa siendo obligatoria cuando el almacenamiento privado está disponible.
- No se cambia el esquema de datos ni se toca el almacenamiento activo durante la validación. Una copia que no supera las comprobaciones se rechaza antes de preparar o escribir los datos restaurados.
- Pruebas ejecutadas sobre el validador aislado: copia sintética coherente aceptada; IDs duplicados, referencias a vehículos inexistentes y tamaño declarado excesivo rechazados. Sintaxis JavaScript comprobada. No se ha restaurado ninguna copia real ni se ha probado el flujo completo en el dispositivo del usuario.


### Revisión adicional AUD-15 — compilación 49 (4.7.25)

- Se completa la validación de avisos por kilometraje: el intervalo debe ser numérico, finito y mayor que cero; el kilometraje de referencia debe ser numérico y no negativo (se admite vacío como cero por compatibilidad con el formato anterior).
- Se refuerza la validación de fotos: Base64 con padding correcto y firma binaria coherente con el MIME declarado (PNG, JPEG, GIF o WebP). No se decodifican ni se muestran imágenes durante la validación.
- Se corrige el número de compilación mostrado en Ajustes, que seguía indicando 46 pese a estar ejecutándose la 48.
- Pruebas sintéticas aisladas: copia coherente con 3 vehículos, 35 movimientos, 1 recordatorio y 3 documentos aceptada; IDs duplicados, referencias inexistentes, Base64 inválido, fecha imposible, tamaño excesivo, intervalo km no numérico/negativo y MIME de imagen discordante rechazados. Estas pruebas no sustituyen la comprobación de lectura de la copia real del usuario.
- No se ha restaurado ni modificado ningún dato real.


### Revisión adicional AUD-15 — compilación 50 (4.7.26)

- Se corrige un falso rechazo: los vehículos sin fotografía, permitidos por el formulario, ahora se aceptan en copias de seguridad.
- Se endurecen los recordatorios: se validan tipo, unidad e intervalo de repetición, fecha o kilometraje de vencimiento, antelación y estado habilitado. Se mantienen valores predeterminados compatibles con recordatorios antiguos.
- Se limita la longitud Base64 de cada adjunto antes de ejecutar expresiones regulares, evitando procesar cadenas desproporcionadas antes de comprobar el límite de 10 MiB.
- Pruebas sintéticas aisladas con una estructura representativa (3 vehículos, 35 movimientos, 1 recordatorio y 3 documentos): copia válida aceptada; ID duplicado, vehículo inexistente, movimiento vinculado incorrectamente, documento origen inexistente, Base64 corrupto, adjunto superior a 10 MiB rechazados; repetición anual y por kilometraje válidas.
- Se comprobó sintaxis JavaScript de `app.js`. Las pruebas usan datos ficticios y no acceden al almacenamiento del usuario.
- Pendiente: lectura real de los dos archivos exportados del usuario en la compilación 50, deteniéndose en la vista previa. No se debe confirmar restauración.
- La validación de firma de imagen comprueba cabecera y MIME, pero no sustituye un decodificador completo ni garantiza que el archivo de imagen esté íntegro o libre de contenido malicioso.


### Corrección de compatibilidad AUD-15 — compilación 51 (4.7.27)

- Tras el rechazo comunicado al probar las copias del usuario, se revisó el esquema de recordatorios y documentos.
- Se flexibilizó la validación de valores heredados en recordatorios (tipo/unidad de repetición) y de referencias opcionales a documentos o registros que pueden haberse eliminado legítimamente.
- Se mantienen los controles de estructura, IDs duplicados, existencia del vehículo propietario, fechas, límites de longitud/tamaño y Base64 de adjuntos.
- Pruebas sintéticas: recordatorio con tipo/repetición antigua, vínculo a documento eliminado y documento asociado a registro eliminado se aceptan; vehículo inexistente, fecha imposible, kilometraje negativo e ID duplicado se rechazan.
- Sintaxis de `app.js` comprobada. Las pruebas son aisladas con datos ficticios; no demuestran todavía que los archivos reales del usuario sean legibles.
- Pendiente de nueva comprobación del usuario: seleccionar copia externa y clave en compilación 51 y detenerse en la vista previa, sin restaurar.


## Diagnóstico de copias AUD-15 — compilación 53 (4.7.29)

- Se completan las salidas diagnósticas que faltaban en la validación de fotografías y adjuntos. Los rechazos por MIME/Base64, firma de imagen, tamaño y contenido de adjuntos identifican ahora su causa en vez de devolver un `false` sin código.
- La importación externa conserva el primer archivo seleccionado y muestra qué segundo archivo falta; la validación de la pareja se ejecuta cuando ambos están disponibles, independientemente del orden de selección.
- Esta compilación corrige instrumentación y flujo de selección, pero todavía no demuestra que las copias reales superen la validación. No restaurar ni eliminar copias. Pendiente: ejecutar pruebas sintéticas con el esquema completo y, después, una lectura no destructiva de las copias reales hasta el resumen.




### Pruebas sintéticas adicionales del validador 4.7.30

- Se ejecutó la función `validBackup` extraída del código publicado, aislada del almacenamiento del usuario.
- Aceptados: payload coherente con vehículo, movimiento, recordatorio y documento; fotografía PNG y JPEG con cabeceras válidas; documento con vínculo histórico ya eliminado; recordatorio heredado con campos opcionales ausentes; vehículo heredado sin foto/fecha de compra; adjunto heredado sin caducidad/nota; movimiento sin próxima fecha.
- Rechazados en la tanda anterior: fecha imposible, vehículo inexistente, documento vinculado a vehículo inexistente e IDs duplicados.
- Resultado: las estructuras sintéticas habituales y heredadas probadas pasan; las incoherencias seleccionadas se rechazan.
- Límite: no se dispone del contenido de las copias reales y no se ha ejecutado el navegador ni el descifrado AES-GCM en un navegador aislado. Por tanto, aún no se conoce qué dato o etapa provoca el rechazo de las copias del usuario. La siguiente comprobación autorizada es seleccionar los dos archivos reales y detenerse en la vista previa, sin pulsar ninguna acción de revisión/confirmación/restauración.
## Build 54 — importación externa más tolerante (4.7.30)

- Se modifica la selección de los archivos externos para identificar el tipo real por el campo `format` del JSON, no por el input donde se seleccionó.
- Acepta que el usuario seleccione la copia cifrada o la clave en cualquiera de los dos selectores; mantiene el archivo reconocido mientras se selecciona el otro.
- Limpia el valor del input tras capturar el archivo para permitir volver a seleccionar el mismo archivo si fuera necesario.
- Mantiene deshabilitada la acción de revisión hasta descifrar y validar ambos archivos; no restaura automáticamente ni modifica los datos existentes durante la revisión.
- Se sincronizan versión visible, HTML, manifiesto y caché del Service Worker.
- **Estado de pruebas:** revisión estática del flujo y comprobación de unicidad del listener; no se ha ejecutado una prueba dinámica en navegador ni se han utilizado copias reales. No se debe considerar aún verificada la recuperación real.


## Build 55 — diagnóstico preciso de B07 (4.7.31)

- La captura del usuario mostró que una copia interna se descifra, pero la validación falla en B07 (movimiento o historial).
- Se dividió B07 en comprobaciones independientes y el mensaje ahora identifica el índice del movimiento y el campo concreto que falla: vehículo asociado, tipo, descripción, número de factura, fecha o próxima fecha.
- Esta compilación es diagnóstica: no relaja todavía la validación ni modifica datos, movimientos o copias. Permite identificar el campo heredado que no encaja antes de decidir una migración compatible.
- No se ha restaurado ninguna copia real ni se ha probado el resultado en el dispositivo del usuario.
- Sincronización de versión visible, referencia de app.js, caché del Service Worker y manifiesto: 4.7.31 / compilación 55.


## Build 56 — inspección del valor de fecha B07 (4.7.32)

- La prueba del usuario localizó el segundo movimiento: falla el campo de fecha.
- Se añade al diagnóstico el valor de fecha recibido, limitado a 40 caracteres y representado como texto JSON. No se modifica ni normaliza el dato.
- El diagnóstico sigue siendo de solo lectura y no relaja la validación ni modifica los registros o las copias.
- Se sincroniza la versión 4.7.32 / compilación 56 en HTML, app.js, Service Worker y manifiesto.
- Pendiente: el usuario debe facilitar el nuevo mensaje para identificar la representación exacta de la fecha y decidir una compatibilidad segura.


## Build 57 — compatibilidad con movimientos heredados sin fecha (4.7.33)

- La captura de la compilación 56 mostró que el segundo movimiento tiene `d: ""` (fecha vacía).
- El formulario actual exige fecha al crear/editar un movimiento, pero el historial puede contener un registro antiguo sin fecha. La validación de copias ahora admite fecha ausente o vacía, manteniendo el valor original sin inventar ni asignar una fecha.
- Se siguen rechazando fechas no vacías con formato inválido o imposibles.
- Pruebas aisladas del validador: fecha vacía heredada aceptada; fecha válida aceptada; fecha imposible rechazada; texto arbitrario rechazado.
- No se ha restaurado ni modificado ninguna copia o registro del usuario. La compatibilidad solo permite llegar a la revisión de la copia.
- Versión sincronizada: 4.7.33 / compilación 57 en app.js, index.html, Service Worker, manifiesto y este plan.


## Build 58 — sincronización de versión y metadatos (4.7.34)

- Se detectaron referencias incoherentes que habían quedado tras la compilación 57: el encabezado HTML indicaba compilación 54, el Service Worker cacheaba `app.js?v=54` y los metadatos de las copias seguían declarando `appVersion: 4.7.30`.
- Se sincronizan versión visible, título HTML, manifiesto, referencia del script, nombre de caché del Service Worker y recursos de icono con la versión 4.7.34 / compilación 58.
- Las copias nuevas declararán `appVersion: 4.7.35`. No se altera el formato de copia ni se modifican registros o adjuntos existentes.
- Hallazgo sobre documentos: el resumen cuenta todos los adjuntos; la ficha filtra por coincidencia de `f.v` con el ID del vehículo. El validador exige que cada adjunto esté asociado a un vehículo existente. La restauración convierte todos los adjuntos y los inserta en una única transacción IndexedDB. No se ha identificado una omisión intencionada de documentos.
- La ausencia de un documento en la ficha no permite concluir que se haya perdido: puede estar asociado a otro vehículo o no estar visible por un problema de lectura/renderizado. Sigue pendiente un diagnóstico de solo lectura de los adjuntos existentes, agrupados por vehículo, sin exportar nombres ni contenido y sin modificar IndexedDB.
- No se ha probado esta compilación en el dispositivo del usuario. La sincronización estática no acredita por sí sola el comportamiento en navegador.


## Build 59 — diagnóstico local de adjuntos (4.7.35)

- Se añade en Copias de seguridad una herramienta de diagnóstico local de solo lectura.
- Lee IndexedDB y muestra los adjuntos agrupados por vehículo, adjuntos sin vehículo coincidente y registros cuyo Blob no parece disponible.
- Muestra nombre, tipo y tamaño localmente en pantalla para permitir identificar una asociación incorrecta. No envía datos, no crea copias, no exporta contenido y no escribe ni elimina registros.
- La herramienta no recupera archivos que ya no estén en IndexedDB; permite distinguir entre asociación incorrecta, registro huérfano y objeto Blob ausente.
- Se sincronizan versión visible, HTML, referencia de app.js, caché del Service Worker y manifiesto: 4.7.35 / compilación 59.
- Validación pendiente: revisión estática y prueba del usuario en su instalación. No se ha ejecutado en su navegador ni se ha accedido a su IndexedDB.


## Build 60 — escape seguro del identificador de adjuntos (4.7.36)

- Se detectó que la tarjeta de documentos construía manualmente el atributo `data-p` concatenando el identificador del adjunto sin escapar comillas. Un identificador manipulado podría romper el atributo HTML y abrir una vía de inyección en la interfaz.
- Se sustituye esa concatenación por el helper central `a('delD', f.id, id)`, que serializa los argumentos y aplica el escape HTML utilizado por la aplicación.
- El cambio afecta únicamente a cómo se genera el botón «Borrar» de cada tarjeta. No modifica IDs, adjuntos, vehículos, movimientos, copias ni el almacenamiento.
- Se sincroniza la versión 4.7.36 / compilación 60 en HTML, JavaScript, manifiesto y Service Worker. La caché del shell pasa a `mi-garaje-shell-v60` y referencia `app.js?v=60`.
- Validación realizada: inspección estática del punto vulnerable y comprobación de que el patrón antiguo aparece una sola vez antes de sustituirlo. Pendiente: análisis sintáctico/dinámico y comprobación en el navegador del usuario. No se afirma todavía que la corrección haya sido probada en su dispositivo.


## Build 61 — validación del color de vehículo (4.7.37)

- Se detectó que `paintOf()` devolvía directamente el valor persistido `v.paint` sin validar su formato. Ese valor se inserta en SVG y estilos dinámicos del escaparate; un valor inesperado podía alterar el marcado SVG/CSS.
- Ahora solo se acepta un color hexadecimal completo `#RRGGBB`; cualquier otro valor usa el color de paleta asignado al vehículo. No se reescriben los datos persistidos ni se pierden colores válidos.
- Cambio limitado a la selección del color mostrado. No modifica vehículos, movimientos, adjuntos ni copias.
- Se sincroniza versión 4.7.37 / compilación 61 en HTML, JS, manifiesto y Service Worker; caché `mi-garaje-shell-v61`, script `app.js?v=61`.
- Validación realizada: comprobación estática del flujo de inserción del color y patrón de validación. Pendiente ejecutar pruebas sintácticas y en navegador; no se afirma validación dinámica.


## Build 62 — endurecimiento del importador DOCX/XLSX (4.7.38)

- Se endurece el lector ZIP utilizado para importar DOCX/XLSX: límites de archivo (15 MiB), entradas (10.000), tamaño descomprimido por entrada (30 MiB), límites de offsets/longitudes, validación de EOCD/índice central/cabecera local y comprobación del tamaño tras descompresión.
- Se añade límite de 15 MiB al archivo importado antes de leerlo. No se modifica la importación CSV/TXT ni el formato de copias de seguridad.
- Los datos importados siguen en vista previa y requieren selección y confirmación explícitas antes de añadirse al historial.
- Cambio local en el lector de importación; no transmite archivos a servidores y no toca los registros existentes.
- Sincronización 4.7.38 / compilación 62: HTML, JavaScript, manifiesto y Service Worker; caché `mi-garaje-shell-v62`, script `app.js?v=62`.
- Validación realizada: comprobación estática de las condiciones de tamaño y límites de offsets. Pendiente prueba sintáctica, pruebas con archivos ZIP/DOCX/XLSX válidos y malformados y comprobación en navegador.


## Build 63 — descompresión acotada y ficha imprimible (4.7.39)

- La descompresión ZIP de DOCX/XLSX ahora consume el flujo por bloques y cancela la lectura tan pronto supera el límite de 30 MiB o el tamaño declarado, en vez de acumular primero el resultado completo en memoria.
- Se comprueba que los XML de sharedStrings y de la hoja de Excel se puedan parsear antes de extraer celdas.
- Se elimina la alternativa `document.write()` de la ficha imprimible. Si la descarga HTML falla, se informa al usuario sin abrir una ventana que escriba contenido HTML.
- No se cambia el contenido de los historiales, vehículos, documentos ni copias. No se altera el formato de copia de seguridad.
- Sincronización 4.7.39 / compilación 63 en HTML, JS, manifiesto y Service Worker; caché `mi-garaje-shell-v63`, script `app.js?v=63`.
- Validación realizada: comprobación estática de los nuevos límites y ausencia de `document.write()` en app.js. Pendiente pruebas automatizadas con DOCX/XLSX reales y malformados, comprobación sintáctica y prueba en navegador.


## Revisión de CSP y coherencia de compilación — build 63

- Se detectó y corrigió en `index.html` una etiqueta de cabecera que mostraba `4.7.39 · 59` mientras Ajustes, el JavaScript, el manifiesto y el Service Worker indicaban compilación 63. Se deja como `4.7.39 · compilación 63`. Corrección solo visual, sin cambio de versión ni de almacenamiento.
- Revisión estática de `index.html` y `app.js`: no se encontraron `eval()`, `new Function`, URLs `javascript:` ni manejadores inline en el HTML estático. El HTML generado dinámicamente sí utiliza atributos inline como `onerror`, `onload` y `onclick`, además de estilos inline. Por ello, imponer ahora una CSP estricta mediante meta etiqueta rompería funcionalidades; no se añade una política incompleta o engañosa.
- Se mantiene Google Fonts como recurso externo de presentación. La app no muestra llamadas directas `fetch`/XHR a servicios externos en las rutas previamente revisadas; esto no sustituye una auditoría completa de dependencias/red.
- Próxima tarea: migrar manejadores inline a delegación de eventos y estilos inline a clases/hojas CSS; después valorar CSP con `default-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `frame-ancestors` mediante cabecera HTTP del hosting y allowlist mínima para fuentes. GitHub Pages no permite configurar cabeceras HTTP personalizadas desde los archivos estáticos del repositorio; una meta CSP no puede aplicar todas las directivas de seguridad.
- Estado de validación: revisión estática únicamente. No se han ejecutado pruebas dinámicas ni se ha probado CSP en navegador.


## Build 64 — sincronización completada y verificada

- La revisión de los archivos remotos confirma que `app.js` declara 4.7.40 / compilación 64; `index.html` muestra 4.7.40 / compilación 64 y carga `app.js?v=64`; `sw.js` utiliza `mi-garaje-shell-v64` y referencia `app.js?v=64`; `manifest.json` declara la versión 4.7.40.
- Se completa la anotación documental de la sincronización. No se ha modificado el código de negocio, el esquema IndexedDB ni los datos locales.
- Verificación realizada mediante lectura remota de los cinco archivos principales, incluidos sus SHA. Esto confirma coherencia en GitHub, pero no sustituye pruebas de instalación, activación del Service Worker ni ejecución real en navegador.


## Build 65 — borrado recuperable de documentos (4.7.41)

- Se cambia el orden de `delD`: primero localiza y elimina el adjunto mediante transacción IndexedDB; solo después actualiza y persiste los recordatorios asociados.
- Si falla la eliminación en IndexedDB, los recordatorios permanecen intactos. Si falla el guardado del nuevo estado de recordatorios, se intenta restaurar el archivo eliminado con una transacción compensatoria y se recupera el estado previo en memoria.
- Si la recuperación compensatoria también falla, se muestra una advertencia explícita para no cerrar la aplicación y conservar las copias de seguridad.
- El borrado no se ejecuta si no se puede leer previamente el archivo. No se cambia el esquema IndexedDB ni el formato de copias.
- Sincronización 4.7.41 / compilación 65: HTML, JS, manifiesto y Service Worker; caché `mi-garaje-shell-v65`, script `app.js?v=65`.
- Validación: revisión estática del flujo y lectura posterior de los archivos remotos. Pendientes pruebas automatizadas de fallo IndexedDB/localStorage y prueba real en navegador.


## Automatización de validaciones — build funcional 4.7.41 / compilación 65

- Se añade `tests/static-regression.test.mjs` para comprobar coherencia de versión/caché PWA, gestión de bloqueo y cambio de versión de IndexedDB, transacciones de adjuntos, orden y recuperación del borrado de documentos, ausencia de `document.write()` y límites del lector ZIP.
- Se añade `.github/workflows/validate.yml` para ejecutar `node --check app.js`, `node --check sw.js` y la batería de regresión en cada push a main, pull request y ejecución manual.
- Primer intento detectó una aserción demasiado estricta en el HTML de cabecera; se corrigió la prueba para contemplar el elemento `small` anidado.
- Ejecución GitHub Actions para commit `a98e588ca93f31fe96f512dcf6f105fe10222513`: **success**. Se han superado sintaxis JavaScript y todas las comprobaciones estáticas añadidas.
- El despliegue de GitHub Pages estaba todavía en curso al documentar este resultado. Estas pruebas no simulan IndexedDB real, fallos de almacenamiento del navegador, ni validan la interfaz en Android; siguen pendientes pruebas dinámicas aisladas y en navegador.
- Los tests usan únicamente archivos del repositorio y no acceden a datos locales de usuarios.


## Pruebas aisladas de transacciones IndexedDB — preparación

- Se añade `tests/indexeddb-transaction.test.mjs`, que extrae y ejecuta la función real `writeFilesAtomically` de `app.js` contra un adaptador de base de datos simulado y controlado.
- Casos cubiertos: escritura correcta de un lote conservando registros previos; aborto de transacción; excepción síncrona durante una escritura y cancelación del lote.
- Se incorpora el test al workflow de GitHub Actions `.github/workflows/validate.yml`.
- La prueba no abre IndexedDB del navegador, no accede al almacenamiento local del usuario y no demuestra el comportamiento de todos los motores de navegador. Es una simulación del contrato de transacción; quedan pendientes IndexedDB real en navegador y fallos de persistencia localStorage/OPFS.
- Estado: archivos publicados y workflow actualizado; ejecución de CI para este cambio pendiente de aparecer y verificarse.


## Build 66 — restauración con recuperación verificable (4.7.42)

- Se revisa el flujo de restauración de copias: la copia se valida y se preparan los adjuntos antes de escribir en los almacenes.
- Si falla la escritura principal, no se inicia la sustitución de documentos. Si falla IndexedDB después de escribir localStorage, se intenta recuperar el valor anterior y se informa de forma distinta si la recuperación se confirma o también falla.
- Tras completar ambos almacenes, los fallos de interfaz ya no desencadenan una reversión parcial de localStorage.
- Se añade `tests/restoration-transaction.test.mjs` con escenarios simulados de éxito, fallo de localStorage, fallo de IndexedDB y fallo de rollback. El workflow ejecuta también esta prueba.
- La simulación utiliza la función real `restoreBackup` y almacenes controlados; no accede al perfil local ni demuestra atomicidad física entre localStorage e IndexedDB. Sigue pendiente prueba real en navegador.
- Se sincroniza la versión 4.7.42 / compilación 66 en app.js, index.html, manifest.json y Service Worker; caché `mi-garaje-shell-v66`, script `app.js?v=66`.


### Corrección de la prueba de restauración

- La primera ejecución de la nueva prueba detectó un error de sintaxis en el propio archivo de test (salto de línea escapado literalmente); las otras tres etapas del workflow sí pasaron.
- Se corrigió el archivo de prueba sin modificar los datos ni la lógica de la aplicación.
- Se añadió cobertura explícita para el fallo del segundo intento de escritura durante el rollback de localStorage.
- Pendiente: verificar una nueva ejecución completa de GitHub Actions tras esta corrección.


### Ampliación de pruebas de restauración — 7/12/2026

- Se amplía `tests/restoration-transaction.test.mjs` para cubrir el fallo al crear la copia preventiva y el rollback cuando antes no existía la clave `garage` y tampoco puede eliminarse la clave nueva.
- Estos casos usan almacenes simulados y la función real `restoreBackup`; no acceden a datos reales del navegador.
- Pendiente comprobar la ejecución CI del commit que incorpora estos escenarios.


### Build 68 — sincronización y validación pendiente

- La compilación de seguridad 4.7.44 / 68 ya incorpora el endurecimiento de MIME de adjuntos, el bloqueo de SVG/HTML como contenido activo y el escape adicional de fechas y títulos dinámicos.
- GitHub Actions confirmó que las pruebas de identificadores y de adjuntos pasan. La prueba de regresión estática falló porque `manifest.json` aún decía 4.7.43; también se detectó que `sw.js` seguía usando la caché 67 y `app.js?v=67`.
- Se corrigen ahora el nombre del manifiesto a 4.7.44, el nombre de caché a `mi-garaje-shell-v68` y el recurso `app.js?v=68`.
- No considerar la compilación 68 validada ni solicitar actualización de la PWA hasta que el workflow completo vuelva a pasar y se compruebe el despliegue.
- Las pruebas son automatizadas y aisladas; sigue pendiente una prueba manual controlada en Chrome Android.


## Revisión CSP — estado observado 7 de diciembre de 2026

- Versión observada en la rama principal: Mi Garaje 4.7.44, compilación 68. app.js, index.html, sw.js y manifest.json están sincronizados.
- index.html declara una CSP mediante meta etiqueta: default-src 'self', object-src 'none', frame-src 'none', script-src 'self', connect-src 'self', y allowlists explícitas para estilos, fuentes e imágenes locales.
- Se mantiene style-src 'unsafe-inline' porque la aplicación genera estilos dinámicos en vistas, gráficos y previsualizaciones. No se permite 'unsafe-inline' en script-src.
- Google Fonts requiere https://fonts.googleapis.com en style-src y https://fonts.gstatic.com en font-src. Las imágenes locales pueden usar blob: y data:.
- La política se ha contrastado con el HTML de entrada y los recursos que la app necesita. La impresión exporta un HTML descargable independiente; no forma parte del documento principal protegido por la meta CSP.
- Limitación importante: una CSP declarada mediante meta etiqueta no puede aplicar frame-ancestors, sandbox ni directivas de informe. Por tanto, esta política no demuestra protección completa contra clickjacking. GitHub Pages no permite configurar cabeceras HTTP personalizadas desde los archivos estáticos del repositorio. Para añadir frame-ancestors 'none', X-Frame-Options, X-Content-Type-Options y otras cabeceras, hará falta un alojamiento o proxy/CDN que permita establecerlas.
- Se añade comprobación automatizada para la presencia y directivas esenciales de la CSP, la ausencia de scripts inline y la ausencia de manejadores inline en index.html.
- Alcance de validación: las pruebas de CI son estáticas y no sustituyen una prueba de navegación real con CSP activa en Chrome Android/Firefox. Queda pendiente comprobar impresión, imágenes, importación/exportación, OPFS, IndexedDB y navegación en navegador.
- No se cambia el esquema de datos, localStorage, IndexedDB ni el formato de las copias.


## Gestión de URL temporales de adjuntos — compilación 69 (4.7.45)

- Se ha detectado que la vista de documentos creaba URL mediante URL.createObjectURL() sin conservar sus identificadores para revocarlas posteriormente.
- Se añade un registro en memoria de las URL temporales creadas para las previsualizaciones y descargas de adjuntos.
- Al reconstruir la lista de documentos y al cerrar el modal que contiene esa lista, se revocan las URL registradas mediante URL.revokeObjectURL() y se vacía el registro.
- La revocación afecta únicamente a referencias temporales del navegador; no elimina ni modifica los Blob almacenados en IndexedDB.
- Se añade una prueba aislada para comprobar registro, revocación de todas las URL y liberación idempotente.
- Se incrementa la versión a 4.7.45 / compilación 69 y se sincronizan index.html, app.js, sw.js y manifest.json.
- Se mantienen los límites actuales de 10 MB por adjunto y la lista de MIME permitidos. No se cambia el formato de datos ni de copias.
- Pendiente: validación funcional en Chrome Android/Firefox de previsualización, descarga, cierre del modal y navegación repetida; las pruebas Node simulan la API URL y no prueban el ciclo de vida del navegador real.


## Integridad de adjuntos en copias — compilación 70 (4.7.46)

- La validación de copias exige que el MIME de cada adjunto pertenezca a la lista admitida y coincida con la extensión: PNG/JPEG/WebP/GIF, PDF, DOC/DOCX, XLS/XLSX o TXT.
- Se rechazan HTML/SVG, MIME no admitidos y discrepancias de extensión y MIME.
- La lectura de Blob al crear copias comprueba que sea un Blob legible, no vacío, no superior a 10 MiB y con MIME permitido.
- La creación de copia comprueba el máximo de 100 adjuntos y el máximo agregado de 40 MiB antes de serializarlos.
- Se propagan los errores de lectura/aborto de FileReader; una copia incompleta no se considera creada.
- Se corrige el campo appVersion del payload de copia a 4.7.46.
- Se sincronizan app.js, index.html, sw.js y manifest.json. No se modifican registros ni adjuntos ya guardados.
- Las pruebas de validBackup comprueban MIME y extensión; las guardas de Blob se comprueban mediante regresión de código. Queda pendiente simular FileReader/Blob y probar en navegador real.


## Protección persistente ante rollback fallido — compilación 71 (4.7.47)

- Se incorpora un marcador local `garage-recovery-lock` para identificar una restauración en curso o una recuperación que no pudo completarse.
- Antes de modificar el almacenamiento principal, la restauración exige que la copia preventiva se haya creado (cuando OPFS está disponible), captura el valor previo y activa el marcador. Si no puede activar el marcador, cancela sin modificar los datos.
- Si falla la escritura de documentos en IndexedDB, intenta restaurar el valor anterior de `localStorage.garage`. El marcador solo se retira cuando el rollback está confirmado.
- Si falla el rollback, no se puede retirar el marcador o no puede garantizarse el estado, se activa el modo de protección y se bloquean las operaciones de modificación. Una recarga detecta el marcador y vuelve a entrar en protección.
- También se activa el modo de protección si fallan las recuperaciones compensatorias al borrar un documento o un vehículo.
- Si la restauración termina pero no se puede retirar el marcador, se mantienen los datos restaurados y la aplicación queda protegida; no se intenta una reversión parcial de IndexedDB.
- Se amplía la prueba aislada para cubrir restauración correcta, fallo de escritura principal, fallo de IndexedDB, rollback fallido, copia preventiva fallida, fallo al activar el marcador y fallo al retirarlo. Las pruebas ejecutan las funciones reales de producción con almacenamiento simulado.
- No se ha modificado el formato de las copias ni el esquema de IndexedDB, y no se han accedido a los datos del usuario.
- Validación automatizada completada correctamente en la ejecución de la compilación 71; pendiente únicamente la prueba funcional en navegador real.


## Verificación obligatoria de copias preventivas — compilación 72 (4.7.48)

- La creación de una copia interna ahora relee el archivo recién escrito, recupera su clave local, lo descifra y valida el contenido antes de devolver éxito.
- Si la verificación falla, la nueva copia no se presenta como válida y se intenta retirar únicamente el archivo y la clave de esa copia recién creada; no se modifican las copias anteriores.
- La restauración exige siempre una copia preventiva creada y verificada. Si OPFS/almacenamiento privado no está disponible, o la copia no puede leerse y validarse, la restauración se cancela antes de modificar `localStorage.garage` o IndexedDB.
- Se actualiza la versión incluida en los metadatos de copia a 4.7.48; no cambia el esquema ni la estructura de datos.
- Se amplían las pruebas aisladas para comprobar que la restauración no continúa cuando falta el almacenamiento privado de copias.
- La verificación automatizada y el despliegue se completaron correctamente en la revisión de la compilación 72; pendiente la prueba funcional en navegador real.


## Conservación de copias históricas y limpieza segura — compilación 73 (4.7.49)

- Se elimina la poda automática que mantenía solo cinco copias internas. Crear una copia nueva ya no borra ninguna copia anterior; las copias se conservan hasta que el usuario decida eliminarlas expresamente.
- Motivo: el listado por fecha y metadatos del sobre cifrado no demuestra que una copia antigua siga siendo descifrable y válida. Borrarla automáticamente podría eliminar la última copia recuperable.
- Si falla la verificación de una copia recién creada, se intenta retirar únicamente ese archivo nuevo. Su clave local solo se elimina cuando la retirada del archivo se ha confirmado. Si no puede confirmarse, se conserva la clave para no inutilizar un archivo que quizá siga existiendo.
- Se añade regresión para comprobar que la creación no ejecuta limpieza automática y que la clave no se elimina ante una retirada no confirmada.
- La eliminación manual de copias continúa bajo confirmación explícita del usuario.
- No se ha modificado el formato de copia ni los datos del garaje. La validación y el despliegue de la compilación 73 se completaron correctamente; pendiente la prueba funcional en navegador real.


## Eliminación manual segura de copias — compilación 74 (4.7.50)

- La eliminación manual requiere confirmación explícita. Si se cancela, no se accede al archivo ni a su clave.
- Primero se elimina el archivo cifrado. Solo después de que `removeEntry()` finalice correctamente se intenta borrar la clave correspondiente de IndexedDB.
- Si falla la eliminación del archivo, la clave se conserva para no inutilizar una copia que todavía podría existir.
- Si el archivo se elimina pero falla la limpieza de la clave, la interfaz informa de que queda una clave residual; no afirma que la operación haya terminado completamente.
- Se añade una prueba aislada que extrae y ejecuta la función real `deleteLocalBackup` de `app.js`, simulando cancelación, fallo de eliminación del archivo, fallo de limpieza de clave y éxito.
- GitHub Actions ejecutó sintaxis, validación de copias, seguridad de adjuntos/MIME, regresión estática, transacciones IndexedDB y restauración/recuperación. El trabajo `static-regression` terminó en `success`.
- El registro del workflow muestra que las pruebas dinámicas de restauración y borrado ejecutan funciones reales de producción con dobles simulados de almacenamiento. No acceden al perfil ni a los datos del usuario; no sustituyen una prueba de navegador.
- No se cambia el formato de las copias, el esquema de IndexedDB ni los datos del garaje.
- Pendiente: prueba funcional en Chrome Android/Firefox de creación, revisión, exportación, importación, restauración y eliminación de copias. No actualizar la PWA hasta decidir realizar esa prueba.


## Protección ante fallo doble al guardar adjuntos — compilación 75 (4.7.51)

- Se revisó el flujo de `saveD`: primero guarda los adjuntos en una transacción IndexedDB y después persiste los recordatorios asociados en `localStorage.garage`.
- Si falla el guardado de recordatorios, la aplicación intenta retirar en una transacción el lote de adjuntos recién guardado.
- Hallazgo: si esa compensación también fallaba, la versión anterior solo mostraba un aviso, sin activar el bloqueo global de protección.
- Corrección: ante el fallo doble se descartan de la memoria los recordatorios temporales de ese intento, se activa `activateDataRecoveryProtection()` y se informa de que no debe continuarse editando. No se afirma que el lote haya sido revertido.
- Se añade una prueba aislada que extrae y ejecuta la función real `saveD` de `app.js`, con IndexedDB y almacenamiento simulados, y fuerza el fallo del guardado y de la compensación.
- La prueba comprueba que se intenta retirar el lote, que se activa el bloqueo, que no quedan recordatorios temporales en memoria y que el formulario no se cierra como si el guardado hubiera tenido éxito.
- No se cambia el formato de las copias, el esquema de IndexedDB ni los datos existentes. La prueba no accede al perfil real del navegador.
- Pendiente: GitHub Actions y despliegue de esta compilación; después seguirá pendiente la comprobación funcional en navegador real.


## Coherencia de memoria al fallar la recuperación de adjuntos — compilación 77 (4.7.53)

- En `delD`, si se elimina un documento pero falla la persistencia de los recordatorios asociados, la aplicación intenta restaurar el archivo original mediante una transacción IndexedDB.
- Se detectó que, si esa recuperación del archivo también fallaba, se activaba el bloqueo de protección, pero el array de recordatorios en memoria podía permanecer filtrado aunque `localStorage.garage` conservara el estado anterior.
- Corrección: antes de activar la protección por fallo de rollback, se restaura en memoria el array de recordatorios previo. La aplicación no muestra la vista como si el borrado hubiese concluido.
- Se añade una prueba aislada que extrae y ejecuta la función real `delD` con IndexedDB simulado. Fuerza el fallo de guardado y de recuperación y comprueba la restauración de recordatorios y el bloqueo de protección.
- La compilación 76 (4.7.52) superó los nueve pasos de GitHub Actions. La compilación 77 requiere validación independiente.
- No se modifica el formato de copias ni el esquema de IndexedDB. No se accede a los datos del usuario.
- Pendiente: CI y despliegue de la compilación 77, más prueba funcional en navegador real.


## Bloqueo redundante de recuperación — compilación 79 (4.7.55)

- Se incorpora un almacén IndexedDB independiente `MiGarajeRecovery1`, con object store `locks`, sin alterar la base de documentos `MiGarajeFiles13`, sus versiones ni sus registros.
- El arranque espera la lectura del marcador independiente antes de ejecutar el render inicial. Si la comprobación no puede completarse, activa el modo protegido (fallo cerrado).
- La activación del modo protegido intenta persistir el marcador en localStorage e IndexedDB. El estado en memoria se bloquea inmediatamente.
- La restauración escribe el bloqueo preventivo en ambos almacenes antes de modificar `garage` o sustituir documentos; solo continúa si ambos guardados se completan.
- La retirada del bloqueo exige eliminarlo correctamente de ambos almacenes. Si cualquiera de las operaciones falla, se conserva la protección.
- No se cambia el formato de las copias, los datos del garaje ni el esquema del almacén de adjuntos.
- Pendiente: completar pruebas de integración de los fallos parciales y validar todos los pasos de GitHub Actions. No actualizar la PWA ni probar sobre los datos reales hasta completar esa validación.


### Verificación adicional de compilación 79

- Corregida una llamada que no esperaba la promesa de retirada del bloqueo durante la restauración. Ahora el resultado de limpiar ambos almacenes se espera antes de decidir si se mantiene el modo protegido.
- Añadida protección también a los manejadores genéricos de `input/change` y al inicio del arrastre para reorganizar bloques; estas vías podían seguir activas aunque el clic principal estuviera bloqueado.
- GitHub Actions run `47947609757`: todos los pasos del job `static-regression` finalizaron correctamente, incluida la prueba de restauración y recuperación.
- Alcance de las pruebas: funciones reales de producción ejecutadas con dobles simulados de almacenamiento. No equivale todavía a una prueba en Chrome/Firefox reales ni confirma el comportamiento ante todos los fallos físicos del dispositivo.
- La PWA no debe actualizarse hasta completar una última ejecución de CI tras estas comprobaciones y la revisión final de los archivos sincronizados.


### Prueba específica del almacén de recuperación — compilación 79

- Se añade `tests/recovery-lock.test.mjs`, que extrae y ejecuta los helpers reales de producción para abrir, escribir, leer y borrar el marcador `MiGarajeRecovery1`.
- El doble de IndexedDB permite probar persistencia entre dos instancias y fallos simulados de apertura, escritura y borrado.
- Casos cubiertos: detección del marcador tras recrear la instancia; desbloqueo solo tras retirar ambos marcadores; fallos de escritura local/IndexedDB; fallos de borrado conservando el marcador residual; e imposibilidad de abrir IndexedDB manteniendo el bloqueo.
- El nuevo test está incorporado al workflow de GitHub Actions y ha superado la ejecución `47948371857`.
- La simulación no equivale a una prueba en Chrome o Firefox reales; esa validación sigue pendiente.
- Se sincroniza el comentario de versión del Service Worker con la compilación 79. No cambia su lógica de caché ni el comportamiento de los datos.


### Persistencia confirmada al activar el modo protegido — compilación 79

- `activateDataRecoveryProtection` pasa a ser asíncrona y espera el intento de escritura del marcador en IndexedDB antes de resolver.
- Las rutas de borrado y recuperación que activan la protección esperan ahora esa operación, evitando que el flujo finalice antes de que IndexedDB confirme o rechace el marcador.
- La prueba estática exige que la función sea asíncrona y que la escritura de IndexedDB se espere explícitamente.
- La función mantiene el bloqueo en memoria desde el primer instante y conserva el marcador local como segunda vía. Si ambos almacenes fallan, la persistencia tras cerrar el navegador no puede garantizarse; la aplicación queda bloqueada en la sesión actual.


### Casos adicionales de IndexedDB — compilación 79

- La prueba `tests/recovery-lock.test.mjs` incluye ahora escenarios de base de datos bloqueada por otra pestaña y fallo de lectura del marcador, además de apertura, escritura y borrado.
- En ambos casos se exige que el arranque falle de forma cerrada y no habilite la aplicación.
- Se ejecuta en CI como parte del workflow de validación.


### Protección del final de arrastre — compilación 79

- Si un arrastre de reorganización comenzó antes de que se activase la protección, al finalizar ya no persiste el nuevo orden en el almacenamiento.
- Se añade una aserción de regresión para impedir que esa ruta vuelva a escribir durante el modo protegido.


### Compilación 80 — Mi Garaje 4.7.56

- Se versionan conjuntamente `app.js`, `index.html`, `sw.js` y `manifest.json` como compilación 80 para incluir las protecciones de recuperación y sus pruebas ampliadas.
- Se actualiza el identificador de caché del shell a `mi-garaje-shell-v80` y la referencia del script a `app.js?v=80`.
- GitHub Actions run `48013272562`: los 11 pasos del job `static-regression` han finalizado correctamente, incluida la comprobación de coherencia de versión, las pruebas de restauración y la prueba específica del bloqueo IndexedDB.
- No se ha actualizado la PWA del dispositivo ni se ha probado sobre los datos reales del usuario.


### Prueba de navegador real — compilación 80

- Se añade `tests/recovery-lock-browser.html` y su lanzador `tests/recovery-lock-browser.test.mjs`.
- GitHub Actions ejecuta Chromium headless real, con un perfil temporal aislado y servidor HTTP local; no utiliza el perfil del navegador del usuario.
- La prueba ejecuta los helpers reales de producción contra IndexedDB nativo del navegador y comprueba persistencia entre instancias, detección del marcador solo en IndexedDB, pantalla protegida al arrancar, conservación exacta del valor centinela de `localStorage.garage` y arranque normal tras retirar el marcador.
- Primera ejecución: detectó problemas en el propio lanzador/espera de Chromium; no se atribuyeron a la aplicación. Se corrigió el protocolo de espera y el cierre/limpieza del perfil temporal.
- Ejecución final correcta: GitHub Actions `48024254865`, todos los pasos del job `static-regression` en éxito, incluida la prueba con IndexedDB real.
- Alcance pendiente: Chrome Android y Firefox no se han probado en el dispositivo del usuario. La prueba CI usa un perfil desechable y no toca los datos reales.



### Prueba de navegador adicional — Firefox real (compilación 80)

- Se añade `tests/recovery-lock-firefox.test.mjs`, ejecutada con Playwright y Firefox headless real.
- La prueba reutiliza el caso de integración del bloqueo: helpers de producción, IndexedDB nativo, arranque protegido con marcador independiente y arranque normal tras retirarlo.
- El workflow instala Playwright y Firefox durante la ejecución; no se añade dependencia de runtime a la PWA ni se modifica el manifiesto.
- GitHub Actions run `48025439105`: todos los pasos del job `static-regression` finalizaron correctamente. Chromium y Firefox superaron las pruebas con IndexedDB real.
- Los perfiles de ambos navegadores son temporales y aislados. No se usan los datos ni el perfil del navegador del usuario.
- Alcance pendiente: validación funcional en Chrome Android del dispositivo del usuario, y comprobación manual de operaciones habituales con una copia aislada. No declarar la compilación validada en dispositivo ni pedir actualización todavía.



### Restauración interrumpida — pruebas de compilación 80

- Se añade `tests/recovery-interruption.test.mjs`, que ejecuta la función real `restoreBackup` y la comprobación real `verifyRecoveryLockAtStartup` con almacenes aislados.
- El escenario interrumpe la restauración después de escribir el nuevo estado principal y antes de terminar la sustitución de adjuntos. Simula un cierre abrupto sin ejecutar rollback ni limpieza.
- Resultado: los marcadores de protección local e IndexedDB permanecen; una nueva instancia detecta el bloqueo y no habilita la aplicación ni modifica el estado intermedio.
- Se integra la prueba en `.github/workflows/validate.yml`.
- GitHub Actions run `48026053376`: 14 pasos completados correctamente, incluyendo la prueba nueva, Chromium headless e IndexedDB nativo y Firefox headless e IndexedDB nativo.
- Alcance: se demuestra el cierre seguro tras una interrupción; **no** se demuestra recuperación automática del estado anterior.
- Hallazgo pendiente: `createLocalBackup(true)` devuelve únicamente un booleano y el marcador de recuperación no registra el identificador de la copia preventiva. Por tanto, al reiniciar no existe una asociación inequívoca entre una restauración interrumpida y su copia preventiva.
- Próximo trabajo: diseñar un diario transaccional persistente que vincule la operación con la copia preventiva verificada y permita una recuperación explícita, validada e idempotente. No ejecutar recuperación automática ni retirar marcadores si no se puede demostrar la integridad de la copia y la coherencia de los dos almacenes.
- No se incrementa la versión de la PWA en esta fase y no se solicita actualizar el dispositivo. Las pruebas utilizan perfiles y almacenes aislados.

### Asociación de restauración con copia preventiva — fase de recuperación, compilación 80 en desarrollo

- `createLocalBackup(silent, returnMetadata)` mantiene el retorno booleano para los llamadores existentes y permite que la restauración solicite metadatos de la copia creada.
- En la ruta de restauración, la copia preventiva solo se acepta si la función devuelve un identificador no vacío y confirma que se ha releído y descifrado correctamente. La restauración se cancela antes de modificar los datos si esa verificación falla.
- `setRecoveryLock` admite metadatos y guarda `backupId` en el marcador redundante de `localStorage` e IndexedDB antes de modificar el almacén principal.
- `activateDataRecoveryProtection` intenta conservar el identificador de copia preventiva ya asociado al marcador cuando refuerza el bloqueo tras un fallo. La intención es evitar que el bloqueo de emergencia pierda la referencia a la copia de recuperación.
- `tests/recovery-interruption.test.mjs` comprueba que ambos marcadores conservan el mismo ID cuando la restauración se interrumpe tras escribir el estado principal.
- La regresión estática exige que la restauración requiera la copia preventiva verificada y asocie su ID al bloqueo.
- GitHub Actions run `48027338258`: 14/14 pasos del job `static-regression` completados correctamente. Incluye restauración simulada, interrupción, persistencia del bloqueo y pruebas de IndexedDB nativo en Chromium y Firefox headless.
- Durante la validación se detectó un fallo del lanzador de Chromium al no obtener `DevToolsActivePort`. Se mejoró el diagnóstico del proceso y el tiempo de espera; la siguiente ejecución superó Chromium y Firefox. El fallo inicial fue del arranque del entorno de prueba y no una regresión funcional confirmada de la PWA.
- Estas pruebas usan perfiles, origen HTTP y almacenes temporales aislados. No acceden a los datos del usuario.
- **Límite actual:** el identificador queda asociado al bloqueo, pero todavía no existe una interfaz ni un procedimiento de recuperación guiada que lea la copia, compruebe su integridad y restaure de forma idempotente ambos almacenes. No se debe retirar el bloqueo ni dar por recuperados los datos solo por conocer el ID.
- Próximo trabajo: definir y probar el diario persistente de recuperación y el flujo de recuperación explícita, con verificación de la copia preventiva, coherencia entre `localStorage` e IndexedDB y pruebas de interrupción durante cada fase.
- No se incrementa la versión de la PWA ni se solicita actualizar el dispositivo en esta fase.

### Discrepancia de identificadores en los bloqueos — ampliación de la fase de recuperación

- `activateDataRecoveryProtection` consulta ahora ambos marcadores (localStorage e IndexedDB) y reúne los identificadores de copia preventiva que encuentre.
- Si ambos marcadores apuntan a la misma copia, se conserva ese identificador como referencia única.
- Si discrepan, no se elige arbitrariamente uno: el marcador registra `backupId` vacío y conserva los candidatos en `backupIds` en ambos almacenes.
- Los refuerzos posteriores del bloqueo también incorporan los candidatos ya acumulados, para no perder referencias durante fallos sucesivos.
- `tests/recovery-interruption.test.mjs` comprueba la conservación de la referencia única, la discrepancia entre almacenes y la persistencia de todos los candidatos tras un segundo fallo.
- GitHub Actions run `48028268620`: 14/14 pasos correctos, incluidos Chromium y Firefox headless con IndexedDB nativo. La prueba cubre la versión del código anterior a la última aserción estática añadida; esa aserción adicional queda pendiente de la siguiente ejecución CI.
- Se añade una regresión estática para impedir que se elimine la lógica de acumulación de candidatos.
- Esta lógica no realiza recuperación ni decide qué copia debe restaurarse. Una discrepancia se mantiene como ambigüedad bloqueada hasta que un procedimiento guiado valide las copias disponibles.
- No se cambia la versión de la PWA ni se solicita actualización del dispositivo.

### Diario persistente de restauración — implementación inicial, compilación 80 en desarrollo

- Se ha añadido una base IndexedDB independiente MiGarajeRecoveryJournal1, con almacén operations, separada del almacén de bloqueos MiGarajeRecovery1.
- El diario guarda un registro de operación con ID estable, versión de esquema, ID de copia preventiva, fase, marcas temporales y almacenes afectados.
- Fases iniciales registradas: prepared antes de iniciar la sustitución, main-written después de escribir localStorage.garage y attachments-written después de sustituir los documentos.
- El arranque consulta el diario además de los dos bloqueos. Si queda un diario pendiente, la aplicación permanece protegida.
- El identificador de copia preventiva del diario se incorpora a los candidatos cuando se refuerza el bloqueo tras un fallo.
- La retirada del bloqueo exige también retirar el diario. Si no puede confirmarse el borrado del diario, la operación permanece protegida.
- Se ha corregido la ruta de error de escritura del diario tras modificar el almacén principal para intentar revertir el estado anterior y mantener el bloqueo si no se puede completar la limpieza.
- tests/restoration-transaction.test.mjs se ha adaptado al diario; tests/recovery-interruption.test.mjs verifica que la fase main-written y la referencia a la copia sobreviven a una interrupción.
- Run 48029521543: 14/14 pasos correctos, incluidos Chromium y Firefox con IndexedDB nativo. Run 48029599796 está ejecutando la regresión estática ampliada del diario; Chromium ya ha pasado y Firefox está en curso.
- Límite importante: esta es la primera capa del diario, no la recuperación guiada completa. Aún no se implementa una rutina que lea la copia preventiva por ID, compruebe su integridad y restaure de forma idempotente los dos almacenes después de un cierre. No se debe quitar el bloqueo manualmente ni considerar recuperados los datos basándose solo en el diario.
- No se incrementa versión de PWA ni se solicita actualización del dispositivo.


## Coordinación segura entre pestañas — Mi Garaje 4.7.57 (compilación 81)

- Hallazgo: una pestaña abierta antes de iniciar una restauración podía conservar `dataRecoveryBlocked=false` en memoria y no detectar por sí sola el bloqueo creado en otra pestaña.
- Corrección: se escucha el evento `storage` para activar inmediatamente la pantalla de protección en las demás pestañas cuando aparece el marcador de recuperación.
- Defensa adicional: cada llamada a `save()` consulta de forma síncrona el marcador local antes de escribir. Si el marcador existe o no se puede consultar el almacenamiento, el guardado falla de forma cerrada.
- Una pestaña que haya detectado la operación permanece bloqueada incluso cuando desaparece el marcador; debe recargarse para volver a leer el estado ya verificado y evitar que datos antiguos en memoria sobrescriban la recuperación.
- No se cambia el esquema de datos ni se alteran registros existentes.
- Prueba añadida: sesión antigua con marcador activo, guardado normal sin marcador, fallo al consultar localStorage y evento storage entre pestañas.
- Archivos: `app.js`, `index.html`, `sw.js`, `manifest.json`, `tests/recovery-cross-tab.test.mjs`, `.github/workflows/validate.yml`.
- Criterio de aceptación: el guardado de una pestaña antigua no debe modificar `garage` durante una recuperación iniciada en otra pestaña.


### Protección frente a escrituras desde pestañas con estado obsoleto — 8 diciembre 2026

- Se amplía la comprobación de cada guardado: además de consultar el marcador de recuperación, save() compara el valor actual de localStorage.garage con la instantánea exacta cargada por esa sesión.
- Si otra pestaña ha guardado cambios y la sesión actual conserva un estado antiguo, el guardado se bloquea, se activa la protección y se exige recargar para volver a cargar el estado persistido.
- Si no se puede consultar el almacenamiento, el guardado también falla de forma cerrada.
- La instantánea inicial conserva el valor literal leído de garage, incluido el caso de que la clave no existiera al abrir una instalación nueva.
- Pruebas de producción añadidas en tests/recovery-cross-tab.test.mjs: cambio externo de garage sin marcador, intento de sobrescritura por sesión antigua, bloqueo al fallar la lectura y conservación del guardado normal cuando no hay conflicto.
- GitHub Actions run 48041309684: 17/17 pasos completados correctamente, incluyendo recuperación guiada, interrupciones, bloqueo entre pestañas, IndexedDB nativo en Chromium y Firefox.
- GitHub Pages run 48041307950: despliegue completado correctamente para el mismo commit ff6aa5a4736da726890c32de5c66a0e7bc2460e5.
- Límite técnico explícito: la comparación previa y el evento storage detectan conflictos secuenciales y sesiones obsoletas, pero localStorage no ofrece una operación atómica de comparar-y-escribir. Dos pestañas que intentasen guardar exactamente al mismo tiempo podrían superar ambas comprobaciones antes de que una escriba. Por tanto, esta mejora reduce el riesgo de sobrescritura, pero no garantiza exclusión mutua frente a escrituras simultáneas. Para garantizarla habría que migrar el guardado a una cola/operación asíncrona coordinada (por ejemplo Web Locks con estrategia de compatibilidad) o centralizar la persistencia en transacciones IndexedDB; requiere revisar los llamadores de save() y no se debe introducir sin pruebas de regresión específicas.
- No se incrementa todavía la versión de la PWA ni se solicita actualizar el dispositivo.

### Auditoría XSS — revisión de puntos dinámicos de inserción HTML (8 diciembre 2026)

- Se han revisado los puntos de inserción HTML dinámico más relevantes de app.js: modal(), formularios de vehículos/registros/recordatorios, listado de adjuntos, previsualización de importaciones, diagnóstico de IndexedDB y listado de copias locales.
- Los campos de usuario visibles en los formularios revisados se insertan mediante esc() para texto y atributos; los identificadores de acciones se serializan mediante a(), que también escapa el JSON para atributos HTML.
- Los nombres, tipos y notas de adjuntos se escapan antes de insertarse; los nombres de descarga pasan además por safeName(). Las URLs de vista previa se crean desde Blob locales validados y las imágenes de vehículos pasan por safeImage().
- El diagnóstico de documentos escapa marca/modelo, nombre, categoría y MIME antes de construir HTML. El listado de copias locales escapa las fechas/valores visibles y utiliza identificadores de copia generados por la aplicación.
- Los catálogos de marca/modelo y tipos de registro que se insertan sin esc() proceden de constantes internas del código, no de datos editables ni de entradas externas.
- No se ha confirmado una ruta XSS explotable en los puntos revisados. Esto es una revisión estática focalizada, no una auditoría exhaustiva de todos los flujos ni una prueba dinámica con payloads en navegador.
- Próximo trabajo: ampliar la revisión a todas las funciones que generan fragmentos HTML (incluidas rec(), kr(), row(), backupPreview() y plantillas de impresión), añadir payloads de prueba para comillas, etiquetas, atributos y esquemas URL, y revisar las fuentes de datos importadas.
- No se ha modificado la lógica de negocio ni los datos del usuario durante esta revisión.

### Pruebas XSS sobre copias externas — 8 diciembre 2026

- Se añade tests/security-backup-xss.test.mjs, que ejecuta las funciones reales validBackup() y backupPreview() en un contexto VM aislado.
- La prueba utiliza payloads de marcado/SVG en marca, notas, recordatorios y metadatos de adjuntos. Confirma que el validador los trata como texto sujeto a límites y que el resumen de importación no refleja esos campos.
- Se comprueba también que un adjunto HTML con MIME text/html no puede entrar como documento permitido; el validador exige una combinación MIME/extensión de la lista admitida.
- La prueba queda integrada en .github/workflows/validate.yml como paso independiente.
- En la ejecución 48044719610, la prueba XSS del renderizado y la prueba XSS de copias importadas pasaron, junto con las pruebas anteriores. En el momento de registrar esta nota, Chromium había terminado correctamente y Firefox seguía instalándose/pendiente; no se declara cerrada la batería completa hasta que termine.
- Alcance: pruebas unitarias de funciones reales en VM, no análisis antivirus ni prueba dinámica de todos los flujos de importación en navegador. Los formatos permitidos pueden contener documentos con contenido activo propio; la política de MIME no sustituye un análisis antimalware.
- No se modificaron datos reales ni se incrementó la versión de la PWA.

### Auditoría inicial de privacidad y comunicaciones externas — 8 diciembre 2026

- Revisión estática de app.js: no se localizaron llamadas fetch, XMLHttpRequest, sendBeacon, WebSocket, EventSource, navegación externa programática, document.write, eval ni new Function.
- index.html carga Google Fonts desde fonts.googleapis.com y fonts.gstatic.com. Esto provoca solicitudes del navegador a Google para obtener hojas de estilo y fuentes; Google puede recibir datos técnicos de conexión como la dirección IP y metadatos de la solicitud. No se observó transmisión de registros del garaje ni documentos mediante esa integración.
- La CSP actual limita connect-src a self y declara los orígenes de Google Fonts únicamente en style-src/font-src. El Service Worker cachea exclusivamente la interfaz declarada y no intercepta solicitudes externas ni operaciones POST.
- No existe package.json ni package-lock.json en la raíz; la aplicación no declara dependencias JavaScript de ejecución. El workflow instala Playwright de forma temporal para las pruebas de Firefox, sin versión fijada en el comando actual; esto introduce variabilidad en la herramienta de CI y queda como mejora de cadena de suministro.
- El workflow usa actions/checkout@v4. En una fase posterior se revisará la fijación de acciones a SHA completos verificados y la política de permisos mínimos por job.
- Recomendación pendiente: valorar alojar localmente las fuentes Barlow para eliminar las solicitudes a Google Fonts y reducir dependencias externas. No se ha cambiado el aspecto visual ni la carga de fuentes en esta revisión.
- Alcance: análisis estático del código y configuración consultados; no es una captura de tráfico de red en un dispositivo real ni una auditoría de privacidad de todos los navegadores.
- No se modificaron datos reales ni se incrementó la versión de la PWA.

### Endurecimiento inicial de la cadena de suministro de CI — 8 diciembre 2026

- Se fijó actions/checkout a SHA completo `11d5960a326750d5838078e36cf38b85af677262`, contrastado con la referencia `v4` del repositorio oficial actions/checkout en GitHub.
- Se fijó Playwright a la versión exacta `1.65.2`, cuya publicación `v1.65.2` se comprobó en el repositorio oficial microsoft/playwright. La instalación de CI sigue siendo temporal y no crea ni modifica un package-lock del proyecto.
- Se mantienen permisos globales `contents: read`; no se conceden permisos de escritura al job de validación.
- Se añadió `--no-audit --no-fund` al comando de instalación para evitar operaciones de auditoría/funding innecesarias durante la instalación temporal; la versión queda fijada explícitamente.
- El commit de este cambio es `9b90850a3794ea8af98d26055af8a389da3bdcf8`. Pendiente confirmar la ejecución CI disparada por este commit.
- Esta fijación mejora reproducibilidad, pero no equivale a verificar criptográficamente cada dependencia transitiva de npm ni a una auditoría completa de la cadena de suministro. Se mantiene como trabajo futuro evaluar lockfile dedicado para herramientas de CI y revisión de permisos/acciones de Pages.
- No se modificó app.js, no se cambió la versión de la PWA y no se tocaron datos reales.

#### Aclaración de verificación del pin de checkout

- La primera ejecución tras fijar checkout quedó sin jobs por un problema de formato en el comentario YAML que acompañaba la referencia; no fue un fallo de la acción ni de las pruebas de la aplicación.
- Corregido el formato, la ejecución `48046167675` reconoció el job y superó todos los pasos hasta la instalación de Firefox. La referencia SHA de checkout fue aceptada por GitHub Actions.
- La referencia SHA se mantiene fijada en el workflow. Playwright permanece fijado a `1.65.2`.
- No se considera completada la validación final de este cambio hasta que termine la ejecución asociada al commit `81900adc82e7e61d035a7d0422e5bca6fa4ff03f`.

### Actualización de PWA bajo confirmación del usuario — 8 diciembre 2026

- Hallazgo: `sw.js` ejecutaba `self.skipWaiting()` al terminar cada instalación. Esto activaba una versión nueva sin esperar al botón «Actualizar ahora» de la interfaz y podía provocar un cambio de controlador y recarga mientras el usuario trabajaba.
- Corrección: se elimina la activación automática durante `install`. El Service Worker nuevo permanece en espera cuando ya existe una versión controladora.
- Se añade un listener de mensajes que acepta únicamente `{type: 'SKIP_WAITING'}`; la interfaz ya envía ese mensaje desde la acción explícita «Actualizar ahora».
- Se añade `tests/service-worker-update.test.mjs`: simula el ciclo install/message/activate, comprueba que la instalación no llama a `skipWaiting`, que los mensajes distintos no activan la versión y que la confirmación sí lo hace. También verifica que la limpieza de caché se limita a versiones antiguas con el prefijo de Mi Garaje y que no se llama a borrado de almacenamiento de usuario.
- La prueba se integra en `.github/workflows/validate.yml`.
- El cambio no toca `app.js`, el esquema de datos, localStorage, IndexedDB, OPFS, copias ni documentos.
- Pendiente: confirmar CI completo y despliegue de Pages. La prueba automatizada no sustituye la comprobación real en Chrome Android de que el aviso aparece y la recarga solo sucede tras pulsar el botón.
- No se incrementa el número de compilación de la PWA ni se solicita actualizar el dispositivo hasta cerrar las validaciones.

- Resultado de validación final del commit `03f1dc3afb7944c3c595d4c3d9eac156f6a2a306`: GitHub Actions run `48048060864` completado correctamente. Pasaron la nueva prueba del ciclo de actualización, la regresión existente, Chromium e IndexedDB nativo y Firefox e IndexedDB nativo.
- Publicación GitHub Pages asociada al mismo commit: run `48048059268`, completado correctamente.
- Durante el desarrollo, una primera ejecución detectó una expresión regular mal escapada en el propio test nuevo; se corrigió y la ejecución final completa pasó. No fue un fallo de la aplicación.


### Actualización en varias pestañas — 8 diciembre 2026

- Hallazgo: al confirmar `SKIP_WAITING` desde una pestaña, el nuevo Service Worker puede tomar el control de todas las pestañas abiertas. La lógica anterior recargaba cualquier pestaña que recibiera `controllerchange`, aunque el usuario no hubiera confirmado la actualización en ella.
- Corrección en `app.js`: se registra una intención local `userRequestedUpdate` únicamente cuando se pulsa «Actualizar ahora» y existe un worker en espera. El evento `controllerchange` solo recarga esa pestaña solicitante. Las demás pestañas no se recargan automáticamente.
- Prueba nueva `tests/pwa-multitab-update.test.mjs`: simula dos pestañas independientes, verifica que un cambio de controlador no recarga ninguna por sí solo y que, tras confirmar en una, solo se recarga la pestaña que lo solicitó.
- Integración de la prueba en `.github/workflows/validate.yml`.
- Verificación estática de los recursos de `APP_SHELL`: index.html, styles.css, app.js, manifest.json e iconos referenciados existen en el árbol actual del repositorio.
- No se ha modificado el almacenamiento de usuario, IndexedDB, OPFS, localStorage, copias ni documentos.
- Pendiente: CI y publicación para el nuevo commit; posteriormente prueba real de dos pestañas en navegador. No aumentar compilación ni pedir actualización del dispositivo antes de validar.


### Comportamiento sin conexión y límites de interceptación — 8 diciembre 2026

- Se añadió `tests/service-worker-offline.test.mjs`, que ejecuta el listener real de `fetch` del Service Worker en un entorno aislado.
- Casos comprobados: navegación sin red recupera `index.html` cacheado; fallo de red al pedir `app.js` permite recurrir al script cacheado; peticiones POST, recursos externos y rutas no declaradas no reciben `respondWith` del Service Worker.
- La lista APP_SHELL se contrastó con el árbol actual del repositorio y todos los recursos declarados existen.
- Prueba integrada en el workflow de validación.
- Validación completa del commit `92e393473f0686ac32250e9e5ca14ae92ec04ecd`: run `48049186696`, éxito. Incluye nueva prueba offline, prueba multi-pestaña, prueba de actualización del worker, regresiones existentes y pruebas IndexedDB nativo en Chromium y Firefox.
- Publicación GitHub Pages del mismo commit: run `48049185965`, éxito.
- Estas son pruebas automatizadas simuladas del Service Worker, no una prueba de desconexión física en Chrome/Android. No se ha modificado el número de compilación ni se ha pedido actualizar la PWA.


### Revisión adicional de renderizado, enlaces y recursos externos — 8 diciembre 2026

- Revisión estática adicional de los puntos de inserción HTML de `app.js`, incluidos `modal()`, renderizado de registros, vistas de vehículos, adjuntos, previsualización de importaciones, diagnóstico de documentos, listado de copias locales, resumen de restauración y ficha imprimible.
- Los datos de usuario que aparecen en las vistas revisadas se insertan mediante `esc()` o se limitan a valores generados internamente. La previsualización de una copia muestra únicamente recuentos y tamaño agregado; no refleja directamente nombres, notas ni otros campos importados.
- `safeImage()` acepta exclusivamente imágenes rasterizadas PNG/JPEG/WebP/GIF en formato Base64 `data:image`. Los adjuntos se convierten en URLs `blob:` después de filtrar su MIME y las URLs temporales se revocan al liberar la vista.
- Los enlaces de descarga de adjuntos apuntan a URLs `blob:` creadas localmente y usan el atributo `download`; no se localizaron enlaces de navegación externa `target="_blank"` en los puntos revisados. La ficha exportada como HTML escapa los campos de vehículo e historial antes de construir el documento.
- La política CSP en `index.html` limita scripts a `self`, conexiones a `self`, bloquea objetos y frames, y limita imágenes a `self`, `data:` y `blob:`. Las fuentes tipográficas siguen cargándose desde Google Fonts: la solicitud externa puede revelar IP y metadatos técnicos de conexión, aunque no se ha observado envío de datos del garaje. Alojar las fuentes localmente queda como mejora opcional, condicionada a preservar tipografía y diseño.
- El workflow de validación declara `permissions: contents: read`, fija `actions/checkout` a un SHA completo y fija Playwright a `1.65.2`. La instalación temporal de Playwright no usa un lockfile dedicado; las dependencias transitivas y la instalación del navegador aún no quedan fijadas mediante un manifiesto de CI reproducible. Se mantiene como mejora de cadena de suministro.
- No se ha podido confirmar desde la configuración versionada la política de permisos de despliegue de GitHub Pages; el despliegue se ha verificado mediante las ejecuciones de Pages ya registradas, pero no se presume una configuración de permisos que no está en el repositorio.
- Alcance: revisión estática del código y configuración versionados. No equivale a captura de tráfico en un dispositivo real, análisis de documentos potencialmente maliciosos, auditoría de extensiones del navegador ni prueba dinámica exhaustiva.
- No se modificó `app.js`, `sw.js`, la versión de la PWA ni ningún dato del usuario. No se ha solicitado actualizar la aplicación.


### Confirmación de CI y revisión del workflow de publicación — 8 diciembre 2026

- La ejecución de validación del commit `61059bc36f564801f9d258864d13744913b5b168` terminó `completed / success`: run `48054662300`. El job `static-regression` terminó sin pasos fallidos; las pruebas de IndexedDB real en Chromium y Firefox finalizaron correctamente.
- GitHub Pages para el mismo commit terminó `completed / success`: run `48054660028`. Se completaron los jobs de build, deploy y reporte de estado.
- El workflow propio `.github/workflows/validate.yml` declara permisos globales `contents: read`, fija `actions/checkout` a un SHA completo y fija Playwright a la versión `1.65.2`. No solicita permisos de escritura al repositorio.
- La validación se ejecuta en `ubuntu-latest` y usa el Node preinstalado en el runner; no se fija todavía una versión concreta de Node. La instalación de Playwright es temporal y no crea manifiesto ni lockfile en el repositorio. Por tanto, la versión directa está fijada, pero no se ha establecido una cadena completamente reproducible de runner, dependencias transitivas y navegador.
- La publicación de Pages observada utiliza el workflow gestionado por GitHub: jobs de build con Jekyll, upload artifact y deploy. No hay un workflow de despliegue propio en `.github/workflows` que podamos endurecer sin sustituir deliberadamente el mecanismo de publicación. La publicación ha sido satisfactoria, pero no se ha verificado mediante configuración accesible la política exacta de permisos a nivel de repositorio.
- La CSP vigente en `index.html` mantiene `default-src 'self'`, `script-src 'self'`, `connect-src 'self'`, `object-src 'none'`, `frame-src 'none'` y limita `img-src` a `self`, `data:` y `blob:`. Las excepciones de estilo y fuentes remotas se limitan a Google Fonts; sigue pendiente valorar autoalojar Barlow para evitar solicitudes a terceros.
- No se cambiaron archivos ejecutables, configuración de Actions, compilación 81 ni almacenamiento de usuario en esta fase. Se mantiene la decisión de no pedir actualización ni pruebas con datos reales hasta cerrar la auditoría.


### Auditoría focalizada adicional de plantillas HTML — 8 diciembre 2026

- Se han vuelto a recorrer los puntos de inserción HTML de `app.js` y los constructores de vistas que no habían quedado descritos con suficiente detalle: formularios de vehículo, registro y recordatorio; ficha de vehículo; calendario; avisos por kilometraje; diagnóstico de adjuntos; estadísticas; importación de historial; y copias locales.
- En los formularios y vistas inspeccionados, los valores variables procedentes de vehículos, registros, recordatorios y adjuntos se escapan con `esc()` antes de insertarse como texto o atributos. Los argumentos de acciones se serializan mediante el helper `a()`. Los catálogos de tipos y opciones que se insertan directamente son constantes definidas en el código.
- `rec()` escapa tipo, fecha, vehículo, factura, descripción y próxima fecha. `kr()` escapa el nombre del aviso. El calendario construye sus celdas con fechas calculadas internamente y escapa los títulos y nombres de vehículo de los eventos y recordatorios. Las vistas de estadísticas escapan los nombres de categorías que proceden de registros.
- `backupPreview()` solo presenta cantidades y tamaño agregado; no refleja texto arbitrario de la copia. `diagnoseFiles()` escapa nombres de vehículo, archivo, categoría y MIME antes de insertarlos en el diagnóstico.
- Las URLs visibles para adjuntos se generan mediante `URL.createObjectURL()` a partir de Blob filtrados por MIME; los nombres de descarga pasan por `safeName()` y el enlace solo usa la URL local temporal. Las imágenes de vehículo pasan por `safeImage()`, que restringe el origen a imágenes rasterizadas Base64 admitidas. La ficha exportada como HTML aplica escape HTML a campos del vehículo e historial.
- No se ha identificado en esta pasada un flujo directo desde un campo de usuario a un atributo de evento, una URL ejecutable o una navegación externa. La inserción de HTML sigue siendo una superficie sensible: las conclusiones son sobre los constructores inspeccionados, no una garantía de ausencia total de XSS.
- Las pruebas XSS existentes ejercitan helpers y renderizadores reales extraídos de `app.js`, además del validador y resumen de copias; no simulan todos los formularios ni todos los estados del DOM en un navegador real. Queda pendiente ampliar cobertura dinámica de las vistas restantes y revisar comportamiento con navegadores/extensiones reales.
- Validación del commit `80a1fb277710ebabfb4bd15d7fbf45e51aec1e2e`: run `48057151356`, `completed / success`. Publicación de GitHub Pages para el mismo commit: run `48057150029`, `completed / success`.
- No se modificó código ejecutable, el número de compilación ni el almacenamiento de usuario en esta pasada. No se ha solicitado actualizar la PWA ni realizar pruebas con datos reales.



### Auditoría de URLs temporales y navegación — 8 diciembre 2026

- Se revisaron las apariciones de `URL.createObjectURL()`, `URL.revokeObjectURL()`, asignaciones de `href`, atributos `target`, navegación mediante `location` y aperturas de ventanas en `app.js`.
- Los adjuntos se presentan mediante Blob URLs locales creadas después de pasar por `safeAttachmentBlob()`. Solo se mantienen como tipos visualizables los MIME de la lista permitida; un tipo no admitido se degrada a `application/octet-stream`. Las URLs de adjuntos se registran y revocan al liberar la vista.
- El enlace visible del adjunto utiliza esa URL local y el atributo `download`; el nombre pasa por `safeName()`. No se localizaron llamadas a `window.open()`, enlaces `target="_blank"`, esquemas `javascript:`, URLs `data:text/html` ni direcciones web externas codificadas en `app.js`. Las apariciones de `location.href` corresponden a conservar la URL actual al gestionar el historial interno de navegación.
- Las descargas de copias JSON y de la ficha HTML también se generan mediante Blob URLs locales y se revocan tras iniciar la descarga. La ficha HTML se construye con campos escapados y se descarga como archivo; la aplicación no la abre automáticamente en una ventana nueva.
- Límite importante: el filtro MIME y la extensión declarada no verifican criptográficamente el formato interno ni sustituyen un análisis antimalware. Los documentos descargados pueden contener contenido activo propio de su formato; el usuario debe abrirlos con aplicaciones de confianza y mantenerlas actualizadas. No se afirma que la aplicación analice virus.
- Validación del commit `f7e2ac68eda617dfc75fc26060e976b50a12fed0`: run `48074770552`, `completed / success`. Publicación GitHub Pages del mismo commit: run `48074769957`, `completed / success`.
- Alcance: inspección estática de los patrones citados en el código versionado; no incluye pruebas de apertura de cada tipo de documento en todos los navegadores ni análisis dinámico del visor PDF o de aplicaciones externas.
- No se modificó código ejecutable, la compilación 81, el almacenamiento, los documentos ni las copias del usuario. No se ha solicitado actualizar la PWA ni realizar pruebas con datos reales.



### Revisión de recursos CSS y manifiesto PWA — 8 diciembre 2026

- Se inspeccionó `styles.css`: no contiene `@import` ni recursos HTTP(S) externos. La única referencia `url()` es una imagen SVG codificada como `data:` para un icono de interfaz.
- `manifest.json` declara identidad, alcance, modo de visualización, orientación, colores e iconos locales. No declara permisos ni capacidades adicionales del dispositivo.
- En `index.html`, las únicas solicitudes externas de recursos detectadas siguen siendo Google Fonts (hoja de estilos y archivos tipográficos). Los iconos, CSS, JavaScript, manifiesto y shell del Service Worker son recursos del propio proyecto.
- No se cambia CSP ni se retiran las fuentes remotas en esta fase: la tipografía actual forma parte de la interfaz y sustituirla sin disponer de los ficheros de fuente verificados podría alterar el diseño. Se mantiene como mejora opcional estudiar el autoalojamiento con licencias y archivos oficiales.
- Se revisó el workflow de validación: las pruebas de MIME y ciclo de vida de Blob URLs, XSS, restauración, Service Worker y recuperación en IndexedDB real de Chromium y Firefox finalizaron correctamente en el commit `ad0fef01cffc134c7ea33f5cf95b888e42be25f9` (run `48079720839`). Los tres jobs de GitHub Pages (build, deploy y reporte) también finalizaron correctamente (run `48079720085`).
- La cadena de CI todavía no es totalmente reproducible: Playwright tiene versión directa fijada, pero no existe lockfile dedicado ni versión explícita de Node/browser. Se mantiene pendiente preparar una configuración de herramientas de desarrollo con lockfile y versiones verificadas, sin introducir dependencias de ejecución en la PWA.
- No se modificaron archivos ejecutables, configuración de permisos, compilación 81 ni almacenamiento del usuario. No se ha solicitado actualizar la aplicación.


## Revisión complementaria de construcción de diálogos y URLs — 2026-12-08

- Se inspeccionaron todos los puntos de llamada localizados de `modal()`: edición/alta de vehículos, ficha, adjuntos, importación de historial, registros, recordatorios, copias protegidas, selección rápida de vehículo y avisos por kilometraje.
- Los valores de vehículo y registro insertados en los diálogos revisados pasan por `esc()`; las fotos se insertan mediante `safeImage()`. Las opciones de tipo de documento y catálogos de marca/modelo proceden de constantes internas.
- La vista de adjuntos genera URLs temporales con `URL.createObjectURL()` a partir de blobs filtrados por `safeAttachmentBlob()`; los enlaces revisados usan esas URLs locales y nombres de descarga saneados con `safeName()`. La liberación de URLs se centraliza al cerrar el modal.
- Las previsualizaciones de importación escapan nombre de archivo, tipo, fecha, kilometraje y descripción. Los resúmenes de copias se generan desde `backupPreview()` tras validación y descifrado; los campos libres del backup no se muestran como HTML.
- Los usos de `innerHTML` para limpiar contenedores, insertar controles internos y renderizar plantillas siguen requiriendo pruebas de regresión cuando se añadan nuevas vistas. La revisión es estática y focalizada; no demuestra ausencia universal de XSS ni sustituye pruebas dinámicas en todos los navegadores.
- No se modificó código funcional ni datos del usuario en esta revisión.


### Reproducibilidad del entorno de CI — 8 diciembre 2026

- Se actualizó `.github/workflows/validate.yml` para usar el runner fijo `ubuntu-24.04` en lugar de `ubuntu-latest`, evitando que el alias móvil cambie silenciosamente de versión de Ubuntu.
- Se añadió `actions/setup-node` fijado al SHA completo verificado de la etiqueta v4.4.0 (`49933ea5288caeca8642d1e84afbd3f7d6820020`) y se fijó Node.js `22.16.0`.
- `actions/checkout` continúa fijado a SHA completo y Playwright continúa fijado a `1.65.2`; la instalación sigue siendo temporal y no añade dependencias a la PWA.
- El cambio se registró en el commit `6f9c558eb59f8b47d31b8bc65b81df7d3a1dca8a`. En el momento de esta anotación, los workflows de validación y Pages estaban en ejecución; no se da por superada la comprobación hasta que GitHub informe de su conclusión.
- La cadena todavía no es completamente reproducible: no existe lockfile dedicado para Playwright y sus dependencias transitivas, ni se ha fijado explícitamente la versión descargada de Firefox/Chromium ni las versiones de paquetes del sistema instalados por `--with-deps`. No se añade un lockfile improvisado ni se cambia el mecanismo de publicación sin verificar primero la solución completa.
- El cambio afecta al entorno CI, no al código funcional, la compilación, el esquema de datos ni el almacenamiento local de los usuarios.


### Validación coherente de adjuntos vacíos — 8 diciembre 2026

- Se detectó una incoherencia entre la validación de copias importadas y el guardado normal: el validador podía admitir un archivo adjunto cuyo Base64 no contenía bytes, aunque ese archivo no era un documento recuperable.
- Se corrigió `validBackup()` para rechazar adjuntos de cero bytes con el motivo `B16`, manteniendo el límite máximo individual de 10 MiB y el límite total de 40 MiB.
- Se corrigió también `saveD()` para impedir que el usuario guarde archivos vacíos desde la interfaz, de modo que la aplicación no genere nuevas copias con adjuntos que después rechazaría.
- Se añadieron pruebas sobre las funciones reales de producción: un PDF con contenido no vacío se acepta en la prueba de validación; un adjunto vacío se rechaza; y `saveD()` debe detenerse antes de escribir en IndexedDB si el fichero tiene tamaño cero.
- La primera ejecución de estas pruebas encontró dos problemas en la propia integración de tests: una fixture PDF vacía que se había usado como caso válido y un separador de salto de línea mal construido en la prueba aislada de `saveD()`. Se corrigieron las fixtures y el harness; no eran fallos de los datos del usuario ni de los documentos guardados.
- La validación completa del commit `dc5dc4ce635340af955fd9c71093b458099067e3` terminó correctamente (run `48091675899`), y GitHub Pages terminó correctamente (run `48091675120`).
- No se ha inspeccionado ni modificado ningún archivo real del usuario. La regla solo afecta a archivos de tamaño cero; no elimina ni transforma adjuntos existentes.
- La corrección no cambia el esquema de datos ni la compilación PWA. La ejecución del commit posterior que actualiza las acciones de CI para Node 24 debe confirmarse por separado.


### Límites de importación de historiales y lector ZIP Office — 8 diciembre 2026

- Se revisó el importador TXT/CSV/DOCX/XLSX. Los archivos completos ya estaban limitados a 15 MiB y las entradas ZIP descomprimidas a 30 MiB, con máximo de 10.000 entradas.
- Se añadió un límite de 10.000 registros por historial importado y 5.000 caracteres por descripción, coherente con los límites de los datos exportables. El parser procesa las líneas de forma incremental y deja de acumular registros al alcanzar el máximo.
- Se añadieron pruebas sobre el parser real para el máximo permitido, el registro 10.001, las descripciones demasiado largas y la unión de líneas de kilometraje, preservando el comportamiento anterior con saltos de línea.
- Se añadió una prueba del lector ZIP real que construye archivos ZIP mínimos y comprueba lectura válida, tamaño de archivo superior a 15 MiB, entrada descomprimida superior a 30 MiB, discrepancia entre tamaño declarado y real, offset local fuera de límites y más de 10.000 entradas.
- Las pruebas de importación y ZIP quedaron integradas en `.github/workflows/validate.yml`. En el commit `717b9cc9a63d73127f6746acf5f6e750c7fed488`, ambas pruebas terminaron correctamente junto con el resto de la validación (run `48129206193`).
- Alcance: las pruebas de ZIP ejercitan el parser de producción con estructuras controladas en VM; no son fuzzing exhaustivo de todos los formatos Office ni validación CRC/antivirus. La aplicación extrae únicamente las entradas requeridas y no descomprime archivos en el sistema de archivos.

### Endurecimiento de fotografías de vehículos — 8 diciembre 2026

- El selector de foto ahora anuncia y acepta únicamente PNG, JPEG, WebP y GIF; el cargador comprueba también el MIME real declarado por el navegador y rechaza SVG/formatos no rasterizados.
- Se limita el tamaño de entrada a 10 MiB y se rechazan archivos vacíos antes de iniciar FileReader.
- Tras decodificar la imagen, se comprueba que las dimensiones sean válidas y no superen 25 megapíxeles antes de crear el canvas de reducción y codificación. Esto limita el trabajo posterior de canvas, pero no evita por completo la memoria que el propio navegador puede necesitar durante la decodificación.
- Las pruebas ejercitan la función real `loadVehiclePhoto()`: rechazan SVG, archivo vacío, tamaño superior a 10 MiB y una imagen de 30 megapíxeles antes de crear el canvas; verifican que un JPEG admitido inicia la lectura.
- Las pruebas de resolución se han añadido a `tests/attachment-security.test.mjs`; la validación del commit `2adbc8d93d6265ecbf5773386c1d01dfa9a59e5d` estaba ejecutándose al redactar esta anotación. No se considera final hasta confirmar el resultado completo de CI.
- No se modifican fotografías existentes, documentos, copias, registros ni datos locales. La restricción solo afecta a nuevas selecciones de fotos desde la interfaz.


### Pruebas de límites de descompresión y regresión de comunicaciones — 8 diciembre 2026

- Se amplió `tests/office-zip-security.test.mjs` para simular una entrada ZIP comprimida cuyo stream entrega más bytes que el tamaño declarado. La prueba confirma que el lector cancela la descompresión y libera el reader al detectar el exceso.
- La prueba ampliada del lector ZIP, los límites del historial, el control de fotos y el resto de la suite terminaron correctamente en el commit `adae933a96111a79126c2daa6e8e6b17389e11a2`: validación run `48130213754`, conclusión `success`; GitHub Pages run `48130211715`, conclusión `success`.
- Se añadieron comprobaciones estáticas para impedir que `app.js` incorpore inadvertidamente APIs de red (`fetch`, XHR, `sendBeacon`, WebSocket, EventSource) o ejecución dinámica (`eval`, `new Function`), además de aperturas de ventanas nuevas. También se conserva la comprobación de CSP y de ausencia de `document.write`.
- La regresión de ausencia de APIs de red y ejecución dinámica terminó correctamente en el commit `a095b0cb19a248835d992e21e6f303b408a516f8`: validación run `48129831220`, Pages run `48129828868`, ambos `success`.
- Se actualizó `README-SEGURIDAD.md` para describir el almacenamiento local, el cifrado y exportación de copias, los límites de adjuntos/fotos/importación, la CSP real, las solicitudes de Google Fonts y el alcance de las pruebas. No se modificaron datos ni documentos del usuario.
- La actualización de las acciones a checkout/setup-node v5, fijadas por SHA, elimina la advertencia anterior de acciones con runtime Node 20; el entorno de ejecución de pruebas de la aplicación permanece fijado a Node.js 22.16.0.

### Cierre de validación automatizada y publicación — Mi Garaje 4.7.58, compilación 82

- Se sincronizaron versión y compilación en `app.js`, `index.html`, `sw.js` y `manifest.json`: `4.7.58 · compilación 82`, caché `mi-garaje-shell-v82` y recurso `app.js?v=82`.
- Se actualizó la prueba del ciclo de vida del Service Worker para verificar que Build82 elimina las cachés antiguas v80 y v81, sin borrar datos de usuario.
- Se añadió `tests/pwa-smoke.browser.test.mjs`, que inicia un servidor local efímero y abre la aplicación en Chromium real. Verifica arranque sin excepciones, versión visible, cinco secciones de navegación, apertura y cierre del formulario de vehículo, tipos de imagen permitidos y registro del Service Worker. No crea ni modifica registros del garaje.
- Validación completa del commit `d732f30950604314e46e220f3b0dfc26ad627793`: run `48131135171`, `completed / success`. Pasaron también las pruebas de IndexedDB real en Chromium y Firefox, además del smoke test de interfaz.
- GitHub Pages para ese mismo commit: run `48131132261`, `completed / success`.
- La fase automatizada queda cerrada. La prueba smoke cubre un flujo básico real en Chromium; no sustituye una comprobación manual en Android/iOS ni una prueba real de restauración con los datos del usuario. No se han tocado esos datos ni se ha pedido todavía una actualización del dispositivo.


### Verificación de referencias de GitHub Actions — 8 diciembre 2026

- Se contrastaron los SHA fijados en `.github/workflows/validate.yml` contra las referencias oficiales de GitHub:
  - `actions/checkout`: SHA `08c6903cd8c0fde910a37f88322edcfb5dd907a8`, coincide exactamente con la etiqueta oficial `v5.0.0`.
  - `actions/setup-node`: SHA `a0853c24544627f65ddf259abe73b1d18a591444`, coincide exactamente con la etiqueta oficial `v5.0.0`.
- Los SHA estaban bien fijados; el defecto era únicamente el comentario, que los identificaba como checkout v4 y setup-node v4.4.0. Se corrigieron los comentarios para reflejar v5.0.0. No se cambiaron los SHA ni el comportamiento del workflow.
- Pendiente confirmar la ejecución CI disparada por el commit de corrección.

- Confirmación final de la corrección documental: commit `13e68c6d81aa91c9b9ced66ba2f3ff9bbf68d5d2`; validación `48139726811` y despliegue Pages `48139726789`, ambos `completed / success`. La prueba de IndexedDB real en Firefox también terminó correctamente. Los cambios de ese commit son documentales y no modifican la aplicación ni su compilación.



### Inventario de pruebas y cierre de CI — 9 diciembre 2026

- Se recorrió el árbol completo de la rama `main` y se identificaron 21 archivos de pruebas `*.test.mjs`.
- Se contrastó cada archivo con `.github/workflows/validate.yml`: los 21 están referenciados por el workflow, ya sea mediante ejecución directa o comprobación de sintaxis más ejecución. No se encontraron pruebas con ese patrón fuera de CI.
- Se confirmó el cierre de la validación del commit documental `aab14ad2e805f1e4f9f78083b4e64dd10847d9bb`: run `48139980920`, conclusión `success`.
- También se confirmó el despliegue de GitHub Pages para ese mismo commit: run `48139979223`, conclusión `success`.
- La revisión de `save()` confirma que compara el contenido actual de `localStorage.garage` con el snapshot de apertura y bloquea escrituras si detecta un cambio externo. Esta protección reduce conflictos secuenciales entre pestañas, pero la comparación y escritura no constituyen una operación atómica compare-and-swap; una carrera simultánea muy estrecha sigue siendo una limitación conocida. No se ha cambiado el mecanismo de guardado ni se ha añadido una dependencia.
- Alcance: inventario estático del repositorio y lectura del código actual; no equivale a fuzzing, análisis dinámico exhaustivo ni pruebas manuales en dispositivos.
- No se modificaron `app.js`, el esquema de datos, el Service Worker, las copias, los documentos ni los registros del usuario. La versión funcional continúa en 4.7.58, compilación 82.



### Revisión complementaria de puntos de renderizado HTML — 9 diciembre 2026

- Se volvió a recorrer el archivo actual `app.js` y se localizaron 16 usos de `innerHTML` (incluidos los de montaje/limpieza de interfaz y los renderizadores).
- Se revisaron los puntos de contenido dinámico más relevantes:
  - Historial: `hL()` delega cada registro en `rec()`, que escapa tipo, fecha, vehículo, factura, descripción y próxima fecha. El filtro se refleja en un atributo `value` escapado.
  - Calendario y recordatorios: títulos, vehículos y fechas visibles se escapan; los identificadores de acciones pasan por el helper de serialización.
  - Adjuntos: nombre, categoría, fecha, vencimiento, MIME y nombre de descarga se escapan o normalizan; las URL de vista/descarga se crean desde Blob local validado, no desde una URL aportada por el archivo.
  - Diagnóstico de IndexedDB: el helper local `section()` escapa el nombre del grupo y los metadatos de cada adjunto.
  - Vista previa de importación de historial: nombre del archivo y campos descriptivos se escapan antes de insertarse.
  - Vista previa de copias: solo refleja recuentos y tamaño agregado; no introduce marcas, notas ni nombres de adjuntos del contenido importado.
  - Catálogos de marca/modelo usados para generar opciones proceden de constantes internas de la aplicación.
- Se confirma que el inventario de 16 sinks es una revisión estática focalizada, no una prueba dinámica exhaustiva de cada modal y cada combinación de datos. El helper `modal(h)` recibe HTML ya construido por sus llamadores; por ello, cualquier nuevo formulario debe mantener el escape en el punto donde concatena valores dinámicos.
- No se encontró en esta revisión una razón suficiente para cambiar código funcional. Se evita una refactorización global de renderizado en esta fase porque afectaría a muchos formularios y elevaría el riesgo de regresión sin una batería equivalente de pruebas de interfaz.
- No se modificaron datos, documentos, copias, claves ni recursos de la app shell. Versión funcional: 4.7.58, compilación 82.



### Hallazgo de metadatos de copia y cadena de suministro — 9 diciembre 2026

- Se comparó el metadato `appVersion` generado por `buildBackupPayload()` con la versión declarada por la aplicación. La app actual declara 4.7.58, pero el payload de nuevas copias sigue escribiendo `appVersion: '4.7.55'`.
- El campo es informativo: la validación y restauración actuales no lo utilizan para decidir si una copia es válida ni para transformar los datos. No altera cifrado, integridad, documentos ni registros.
- Corrección pendiente para la siguiente actualización coordinada: alinear el metadato y añadir una regresión que compare la versión de la copia con la versión de la app. No se cambia `app.js` aisladamente porque el shell v82 puede conservarlo en caché; la corrección debe acompañarse de incremento coherente de versión/build en `app.js`, `index.html`, `sw.js` y `manifest.json`, más validación y despliegue.
- Cadena de suministro CI: checkout y setup-node están fijados a SHA completos previamente verificados; Node está fijado a 22.16.0 y Playwright a 1.65.2. Sin embargo, la instalación de Playwright usa npm sin lockfile de proyecto, por lo que las dependencias transitivas no quedan fijadas mediante un lockfile versionado. No se generó un lockfile artificial ni se introdujeron dependencias nuevas: el entorno de trabajo no pudo completar una consulta al registro npm. Queda como mejora para cuando pueda generarse y validarse un lockfile real.
- El repositorio es público y GitHub Pages está habilitado. La visibilidad pública afecta al código fuente y a los archivos publicados, no implica que los datos locales del garaje se suban al repositorio; no se detectó una ruta de sincronización de los datos en el código revisado. La revisión de configuración privada de Actions/Pages no se pudo completar con las lecturas disponibles y no se cambió ningún permiso.
- No se modificaron archivos funcionales ni la versión 4.7.58 / Build82. Este registro es documental.



### Regresión de cadena de suministro y cobertura de CI — 9 diciembre 2026

- Se añadió `tests/workflow-supply-chain.test.mjs`, que comprueba que las acciones externas de GitHub Actions usan SHA completos de 40 caracteres, que Node.js y Playwright conservan versiones exactas, que los permisos del workflow siguen siendo de solo lectura y que la validación se dispara al actualizar `main`.
- La prueba también enumera automáticamente los archivos `tests/*.test.mjs` y exige que cada uno aparezca referenciado en el workflow. Así, una prueba nueva no puede quedar olvidada fuera de CI sin que falle la validación.
- El workflow ejecuta esta comprobación en el paso «Verificar cadena de suministro del workflow».
- Inventario actual: 22 archivos `*.test.mjs`; la nueva comprobación confirma que todos están conectados a CI.
- Validación del commit `97818c19fc1ec1f5faaa0da232d749da4a36d084`: run `48272791940`, conclusión `success`. Se completaron las pruebas con IndexedDB real en Chromium y Firefox, además del smoke test Chromium.
- GitHub Pages para ese mismo commit: run `48272790794`, conclusión `success`.
- Limitación pendiente: el workflow todavía instala Playwright sin un lockfile versionado; la nueva prueba fija el número de versión directo, pero no afirma reproducibilidad transitiva completa. Para cerrarlo se necesita generar un lockfile real desde npm y validar su instalación limpia.
- No se modificaron `app.js`, la versión de la PWA ni los datos del usuario.



### Prueba de persistencia criptográfica y OPFS en navegadores reales — 9 diciembre 2026

- Se añadieron `tests/backup-storage-browser.html` y `tests/backup-storage-browser.test.mjs`.
- La prueba ejecuta Web Crypto e IndexedDB reales: genera una clave AES-GCM de 256 bits no exportable, la guarda como `CryptoKey` en IndexedDB, cierra y vuelve a abrir la base, recupera la clave y verifica que sigue siendo no exportable.
- Con la clave recuperada realiza cifrado y descifrado AES-GCM con IV y datos adicionales autenticados; compara el texto resultante.
- Comprueba además OPFS: crea un archivo temporal con envelope de copia, lo vuelve a leer y elimina el archivo y la carpeta de prueba.
- Se ejecuta en Chromium del runner y Firefox mediante Playwright. Los perfiles son temporales y aislados; no acceden a datos reales del garaje.
- Se añadió el paso «Verificar persistencia de claves cifradas y OPFS en Chromium y Firefox» al workflow. La prueba de cadena de suministro confirma automáticamente que el nuevo archivo `.test.mjs` está conectado a CI.
- La primera ejecución del commit intermedio `62c2c60c...` falló en el control de cobertura porque el runner acababa de añadirse y todavía no estaba conectado al workflow. Se incorporó el paso en el commit siguiente; no fue un fallo de cifrado ni de OPFS.
- Validación final del commit `ac0a269105105a5ed841826e58803763c480ca5a`: run `48273361618`, conclusión `success`; todas las pruebas, incluidas las dos nuevas comprobaciones de almacenamiento, pasaron.
- GitHub Pages para ese mismo commit: run `48273361314`, conclusión `success`.
- Inventario actual: 23 archivos `*.test.mjs`, todos conectados a CI.
- Alcance: valida las primitivas de navegador de las que depende el sistema de copias; no reemplaza una prueba de restauración manual de una copia real del usuario ni una auditoría de todos los dispositivos móviles.
- No se modificaron `app.js`, datos, documentos, copias, claves existentes ni la versión 4.7.58 / Build82.



### Lockfile reproducible para las herramientas de CI — 9 diciembre 2026

- Se incorporó `package.json` como manifiesto privado de herramientas de desarrollo. Declara únicamente `playwright@1.65.2` en `devDependencies`; no contiene dependencias de ejecución.
- Se generó `package-lock.json` mediante npm 10.9.2 con Node.js 22.16.0 en GitHub Actions, usando `npm install --package-lock-only --ignore-scripts --no-audit --no-fund`. El lockfile resultante usa formato v3 y fija `playwright@1.65.2` y `playwright-core@1.65.2`, URLs oficiales de npm e integridades SHA-512.
- Se retiró el workflow temporal usado para generar el lockfile. No queda ningún workflow con permisos de escritura adicional; el workflow de validación conserva `contents: read`.
- El workflow permanente sustituye la instalación flotante/no bloqueada por `npm ci --ignore-scripts --no-audit --no-fund`. La instalación de Firefox sigue siendo explícita mediante `npx playwright install --with-deps firefox`. Al ignorar scripts npm, no se ejecutan scripts de instalación de paquetes; el navegador necesario se instala en un paso visible y controlado.
- `tests/workflow-supply-chain.test.mjs` ahora verifica que el manifiesto es privado, que no hay dependencias de producción, que ambas versiones Playwright están fijadas en el lockfile y que existen hashes SHA-512, además de comprobar que CI usa `npm ci`.
- La primera validación tras cambiar el comando detectó que una aserción antigua del propio test aún esperaba el comando anterior. Se actualizó el test para comprobar el nuevo contrato. No fue un fallo de `npm ci`, de Playwright ni de la aplicación.
- Validación completa del commit `fc19224df884a087bb90a947808d9a4025c6b3a6`: run `48284814248`, conclusión `success`. Se completaron también las pruebas reales de Chromium, Firefox, IndexedDB, CryptoKey, AES-GCM y OPFS.
- GitHub Pages para ese mismo commit: run `48284812939`, conclusión `success`.
- El cambio solo afecta al entorno de desarrollo y a la validación. No modifica `app.js`, `sw.js`, la versión 4.7.58 / Build82, ni datos, documentos o copias del usuario.



### Auditoría de escrituras del estado principal y concurrencia — 9 diciembre 2026

- Se localizaron 13 invocaciones de `save()` en los flujos de vehículos, movimientos, recordatorios, mantenimiento e importación. Actualmente `save()` es síncrona y compara el valor de `localStorage.garage` con una instantánea de apertura antes de escribir.
- Esa comparación protege frente a cambios externos ya visibles y detecta conflictos secuenciales, pero no es atómica: dos pestañas pueden leer la misma instantánea antes de que ninguna escriba y después sobrescribirse. No debe describirse como exclusión mutua absoluta.
- Se identificaron tres rutas lógicas que escriben el estado principal: `save()`, la recuperación guiada desde una copia preventiva y `restoreBackup()`; las dos últimas tienen también escritura compensatoria/rollback. Los marcadores de recuperación y el diario IndexedDB protegen frente a interrupciones, pero no sustituyen un bloqueo compartido que serialice todas las escrituras del estado principal.
- La API Web Locks ofrece exclusión mutua asíncrona entre pestañas del mismo origen, pero `save()` hoy es síncrona y sus 13 invocaciones dependen de su retorno booleano inmediato. Aplicarla correctamente exige convertir `save()` en asíncrona, actualizar y probar todos sus llamadores, y adquirir el mismo bloqueo en recuperación guiada, restauración y sus rollbacks.
- La opción de menor impacto es introducir un bloqueo Web Locks común para los tres flujos de escritura, manteniendo el control por instantánea como defensa adicional y definiendo explícitamente qué ocurre si Web Locks no está disponible. La alternativa de migrar el estado principal a IndexedDB transaccional es más amplia y conlleva una migración de datos; no se recomienda como primer paso.
- No se ha modificado el almacenamiento principal ni se ha alterado el comportamiento de guardado en esta auditoría. La implementación de Web Locks queda pendiente de aprobación por su alcance transversal y porque requiere pruebas nuevas de concurrencia real en dos contextos de navegador.


### Implementación inicial del bloqueo común de escrituras — 9 diciembre 2026

- El usuario autorizó el cambio transversal de concurrencia. Se ha empezado a implementar un único Web Lock exclusivo llamado `mi-garaje-state-write-v1`, compartido por los guardados normales, la restauración de copias externas y la recuperación guiada.
- `save()` pasa a ser asíncrona y obtiene el bloqueo antes de comprobar el marcador de recuperación y comparar la instantánea de `localStorage.garage`. Se mantiene la comparación por instantánea como defensa adicional.
- Se han adaptado las 13 invocaciones de `save()` para esperar el resultado y se han convertido en asíncronas las funciones de interfaz que dependen de ese resultado. No se ha cambiado el esquema de datos ni el contenido de registros.
- La restauración externa y la recuperación guiada ejecutan sus flujos completos bajo el mismo bloqueo, incluidas las escrituras compensatorias/rollback. Si Web Locks no está disponible o no puede adquirirse, el guardado normal falla de forma cerrada; la restauración no comienza y la recuperación permanece protegida. No se recurre a un fallback sin exclusión mutua.
- Se añadió `tests/garage-write-lock.test.mjs`: verifica las 13 rutas asíncronas, el uso del mismo bloqueo por restauración y recuperación, la serialización de operaciones y el fallo cerrado cuando falta la API.
- Se amplió `tests/recovery-lock-browser.html` para competir por el helper real de producción en Chromium con Web Locks nativo y comprobar que las operaciones no se solapan.
- Estas modificaciones están pendientes de ejecución de CI. Hasta que la validación completa termine, no se consideran cerradas ni se solicita actualizar la PWA.
- La API Web Locks requiere contexto seguro (HTTPS o localhost). GitHub Pages y los navegadores modernos compatibles cumplen normalmente esta condición; navegadores sin soporte quedan protegidos sin permitir escrituras, restauraciones ni recuperaciones no coordinadas.
- Este cambio coordina operaciones de escritura entre pestañas del mismo origen, pero no sustituye una migración transaccional del modelo de datos ni una prueba manual en dispositivos reales.


### Cierre técnico del bloqueo compartido y preparación de Build83 — 9 diciembre 2026

- Se corrigieron los tests de regresión que extraían funciones por su antigua firma síncrona. Las pruebas ahora esperan las funciones asíncronas y proporcionan un Web Lock simulado cuando ejecutan helpers de producción en VM.
- La validación completa del commit `381873edff1783db65c7c12459e51dccf16c24a3` terminó correctamente: workflow `48287348422`, conclusión `success`; Pages `48287347568`, conclusión `success`.
- En ese run pasaron las pruebas estáticas, las 13 rutas de guardado, restauración transaccional, recuperación guiada, interrupción y reanudación, el test de exclusión mutua, el navegador Chromium real con Web Locks e IndexedDB, el smoke test PWA, Firefox real y persistencia de claves cifradas/OPFS en Chromium y Firefox.
- Tras esa validación se sincronizó la versión funcional a **Mi Garaje 4.7.59 · compilación 83**: `app.js`, `index.html`, `sw.js` y `manifest.json`. El Service Worker usa `mi-garaje-shell-v83` y el recurso `app.js?v=83`, evitando que Build82 conserve el JS antiguo en caché.
- Se corrigió el metadato informativo `appVersion` del payload de copia: ahora se alinea con `4.7.59`. Se añadió una aserción estática para impedir que vuelva a desincronizarse.
- La nueva validación de Build83 está en curso tras la sincronización. No solicitar actualización del dispositivo hasta confirmar su resultado final.
- No se han migrado ni reescrito registros del usuario; los cambios se limitan a código, tests, workflow y documentación.


### Cierre de la reducción de conexiones externas y Build84 — 9 diciembre 2026

- Se identificó que la carga de Barlow y Barlow Semi Condensed desde Google Fonts generaba solicitudes a terceros, aunque no transmitía registros ni documentos del garaje.
- Se incorporaron seis variantes oficiales de Barlow desde el repositorio Google Fonts bajo SIL Open Font License 1.1 y se conserva la licencia en `fonts/OFL.txt`.
- Las fuentes se sirven localmente, se incluyen en el APP_SHELL y se almacenan offline. La CSP ya no permite Google Fonts; `style-src` y `font-src` quedan limitados a `'self'` (con la excepción existente de estilos inline).
- La primera validación detectó un falso positivo en el test estático: el espacio de nombres `http://www.w3.org/2000/svg` dentro de una imagen SVG codificada como data URI no es una solicitud externa. Se afinó la expresión para detectar solo `url(http...)` o `@import url(http...)`, sin excluir esa imagen local.
- Validación final commit `76d92979b9b014536583f298d025d9702c72214d`: workflow `48405478555`, `completed success`. Pasaron pruebas estáticas, Chromium smoke con carga de ambas familias desde archivos locales y sin solicitudes a Google Fonts, IndexedDB real en Chromium/Firefox y persistencia de claves/OPFS en ambos navegadores.
- GitHub Pages del mismo commit: run `48405478088`, `completed success`.
- Versión resultante: **Mi Garaje 4.7.60 · compilación 84**. No se han tocado datos locales ni documentos del usuario.
- La validación no sustituye la prueba manual en Android/iOS; no solicitar actualización del dispositivo hasta cerrar la fase global.


### Verificación offline real de tipografías — 9 diciembre 2026

- Se amplió el smoke test de Chromium para esperar a que el Service Worker controle la página y comprobar que las seis fuentes están presentes en `mi-garaje-shell-v84`.
- El test desconecta realmente el contexto del navegador, recarga la PWA y comprueba que la interfaz arranca y que Barlow y Barlow Semi Condensed siguen disponibles sin conexión. Después restablece la conectividad del contexto de prueba.
- Validación del commit `ccffbb19efd0e2272140f151d44b3ad18dc5ef0a`: workflow `48405984296`, `completed success`. El paso de smoke test offline real en Chromium, Firefox IndexedDB y la persistencia cifrada/OPFS en Chromium y Firefox finalizaron correctamente.
- GitHub Pages del mismo commit: run `48405982460`, `completed success`.
- La prueba se realiza en un entorno efímero de CI, sin usar datos de usuario. No equivale a una comprobación manual en Android/iOS.


### Verificación de Web Locks entre contextos independientes y documentación Build84 — 9 diciembre 2026

- Se amplió `tests/recovery-lock-browser.html` para competir por el helper Web Locks real de producción desde dos contextos de navegación independientes del mismo origen (página principal e iframe), no solo desde dos llamadas del mismo contexto.
- La misma prueba se ejecuta en Chromium y Firefox reales en perfiles temporales. En ambos navegadores pasó la serialización: la segunda operación espera hasta que termina la primera y no existe solapamiento.
- También pasaron en el mismo CI las pruebas de restauración/recuperación, las 13 rutas de guardado, el smoke test offline de Chromium, IndexedDB real en Firefox y la persistencia de CryptoKey, AES-GCM y OPFS en Chromium y Firefox.
- Validación del commit `6776350cfa88b70b5996114bdeaee0c6fb1ff6ff`: workflow `48411417361`, `completed success`.
- GitHub Pages del mismo commit: run `48411414128`, `completed success`.
- Se actualizó `README-SEGURIDAD.md` para eliminar la advertencia ya obsoleta de Google Fonts y describir el bloqueo Web Locks, su comportamiento fail-closed y sus límites.
- Versión funcional sin cambios: **Mi Garaje 4.7.60 · compilación 84**. Este commit solo modifica pruebas y documentación; no cambia el esquema ni toca registros, documentos, copias o claves del usuario.
- La comprobación de concurrencia cubre contextos del mismo origen en Chromium y Firefox de CI. Sigue pendiente la validación manual final en Android/iOS; no se solicita todavía actualizar ni probar datos reales.


### Endurecimiento de CSP y límites de cabeceras en GitHub Pages — 9 diciembre 2026

- La revisión de alojamiento confirmó que GitHub Pages no permite definir cabeceras HTTP personalizadas mediante un archivo `_headers` ni configuración equivalente. La CSP de metaetiqueta no puede aplicar `frame-ancestors`; `frame-src 'none'` solo controla los marcos que carga la propia aplicación y no evita que otro sitio la incruste.
- Se documentaron explícitamente las cabeceras que no se pueden añadir desde este alojamiento: `X-Content-Type-Options: nosniff`, HSTS, `Permissions-Policy` y `Cross-Origin-Opener-Policy`. No se añadió un archivo `_headers` ficticio ni se cambió de proveedor.
- Se incorporó `upgrade-insecure-requests` a la CSP existente. El navegador actualizará las solicitudes de recursos HTTP a HTTPS; esta directiva no sustituye HSTS ni convierte enlaces de navegación a otros dominios.
- Se añadió una aserción estática para impedir que se retire esa directiva y se actualizó el smoke test y la limpieza de caché del Service Worker.
- Versión funcional sincronizada: **Mi Garaje 4.7.61 · compilación 85**, caché `mi-garaje-shell-v85`, JS `app.js?v=85`. El cambio no altera el esquema ni accede a datos, documentos, copias o claves del usuario.
- Referencias: [GitHub Community #54257](https://github.com/orgs/community/discussions/54257), [GitHub Community #199121](https://github.com/orgs/community/discussions/199121), [MDN frame-ancestors](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors), [MDN upgrade-insecure-requests](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/upgrade-insecure-requests).
- Pendiente de validación completa de CI y GitHub Pages. No solicitar aún actualización de dispositivos.


### Pruebas adicionales de superficies DOM con datos importados — 9 diciembre 2026

- Se añadió `tests/security-dynamic-dom.test.mjs`, que ejecuta las funciones reales `safeImage` y `showImportPreview` extraídas de `app.js` en una VM aislada.
- Se comprueba que las fotografías solo admitan data URLs rasterizadas PNG/JPEG/WebP/GIF y que se rechacen SVG, HTML, JavaScript, URLs externas y cadenas malformadas.
- Se inyectan valores hostiles en el nombre del archivo y los campos de una previsualización CSV; el test verifica que se muestran como texto escapado y no crean etiquetas SVG o script.
- La misma prueba genera la ficha HTML descargable con campos hostiles en matrícula, modelo, motor, VIN, notas e historial; verifica que el contenido se escapa y que una foto SVG no se incrusta.
- El test se integra en la validación obligatoria de GitHub Actions y se documenta en el inventario de seguridad. No cambia el comportamiento de la aplicación ni accede a datos reales.
- Validación completa del commit `3fa707f5d2ceaae90e99b61adc2f7edd7f40fee1`: workflow `48414929131`, `completed success`; GitHub Pages `48414925989`, `completed success`.
- La primera ejecución del test aislado detectó un error de extracción en el propio arnés (el separador de MIME `;` se confundió con el final de la declaración). Se corrigió delimitando la función por línea y la segunda ejecución pasó. No fue un fallo de la aplicación.


### Revisión de superficies de permisos del navegador — 9 diciembre 2026

- La revisión de `app.js` encontró una única llamada a `Notification.requestPermission()`, dentro del flujo explícito de activación de notificaciones. La aplicación no utiliza `navigator.geolocation`, `navigator.mediaDevices` ni `getUserMedia()`.
- Se añadieron aserciones a `tests/static-regression.test.mjs` para detectar la incorporación accidental de geolocalización, cámara o micrófono y para exigir que el permiso de notificaciones siga centralizado en el flujo previsto.
- El resultado no implica que el alojamiento esté aplicando una cabecera `Permissions-Policy`: GitHub Pages no permite configurar esa cabecera desde el repositorio. La reducción actual de superficie se basa en que la aplicación no invoca esas APIs.
- Validación completa del commit `90195b492589fa6237cc1f12875ad93d662fbea5`: workflow `48415452513`, `completed success`; GitHub Pages `48415449934`, `completed success`.
- La primera ejecución detectó un escape doble en los patrones RegExp y en la búsqueda del límite de función del test. Se corrigió el propio test y la siguiente ejecución pasó; la aplicación no necesitó cambios.


### Hallazgo: cifrado de los datos activos en reposo — 9 diciembre 2026

- La inspección del guardado real confirma que `save()` serializa el estado principal con `JSON.stringify(S)` y lo escribe en `localStorage.garage` sin cifrado de aplicación.
- Los adjuntos se guardan como Blob en el almacén IndexedDB `files`, también sin cifrado de aplicación. En cambio, las copias internas y externas sí se cifran con AES-256-GCM.
- Esto no contradice el funcionamiento local ni la ausencia de transmisión de datos: es una distinción de protección en reposo. El cifrado de backups no protege el estado activo ni los documentos en IndexedDB.
- Se documentó la limitación en `README-SEGURIDAD.md` y se añadieron recomendaciones inmediatas de seguridad del dispositivo/perfil. No se ha modificado ni migrado ningún dato.
- Cualquier cifrado de los datos activos requiere una decisión de diseño previa: clave derivada de contraseña (mejor separación, pero riesgo de olvido y necesidad de flujo de desbloqueo/recuperación), o clave local no exportable (más cómoda, pero ligada al perfil y no protege frente a código malicioso ejecutado en el mismo origen). Debe cubrir tanto `localStorage` como los Blob de IndexedDB, contemplar migración y rollback verificables, y conservar intacto el formato de exportación existente.
- **No implementar todavía** ni cambiar el formato de almacenamiento activo sin aprobación expresa. La prioridad es terminar el análisis de amenazas y definir recuperación sin pérdida de datos.


### Transparencia en la interfaz sobre cifrado de datos activos — Build86 — 9 diciembre 2026

- El hallazgo de almacenamiento en claro se explica ahora también dentro de Ajustes > Copias de seguridad: el cifrado AES-GCM protege las copias, pero no el estado activo ni los documentos adjuntos guardados en localStorage/IndexedDB.
- Se añaden recomendaciones de bloqueo de pantalla y evitar perfiles compartidos. El texto evita sugerir que los datos activos estén cifrados.
- Se añadió una aserción estática para impedir que el aviso desaparezca accidentalmente.
- Versión sincronizada: **Mi Garaje 4.7.62 · compilación 86**, caché `mi-garaje-shell-v86`, recurso `app.js?v=86`. Se actualiza el test de smoke y la retirada de caché v85.
- No se cambia el formato ni el almacenamiento de los datos; no se migran registros ni adjuntos, ni se alteran claves o copias.
- El cifrado de los datos activos queda como decisión de diseño independiente y no se implementa sin aprobación expresa y un plan de migración/recuperación probado.
- Validación completa del commit `5b2f84995491771a5a61b81e77db54c7d29f2ab8`: workflow `48416473921`, `completed success`; GitHub Pages `48416472452`, `completed success`. Pasaron las comprobaciones estáticas del aviso, el smoke test de Build86, Chromium, Firefox, Web Locks, IndexedDB y persistencia de claves/OPFS.


### Orden seguro al crear copias internas — Build87 — 10 diciembre 2026

- La auditoría del flujo `createLocalBackup()` detectó que se guardaba primero la clave AES-GCM en IndexedDB y después se solicitaba crear la entrada OPFS. Si OPFS rechazaba esa creación, podía quedar una clave huérfana sin archivo de copia.
- Se invirtió el orden: primero se obtiene la entrada OPFS y solo después se persiste la clave. La escritura del contenido cifrado y su lectura/descifrado de verificación mantienen el mismo flujo.
- Se amplió `tests/restoration-transaction.test.mjs` para simular el rechazo de creación OPFS y comprobar que no se almacena ninguna clave ni se eliminan copias anteriores.
- No se cambia el formato de copia, las claves existentes, los datos activos, documentos ni copias del usuario. No se realiza poda automática.
- Versión: **Mi Garaje 4.7.63 · compilación 87**, caché `mi-garaje-shell-v87`, recurso `app.js?v=87`.
- Validación Build87: workflow `48501759576`, `completed success`; validación del estado documental final `48501997603`, `completed success`. Pasaron pruebas estáticas, smoke test Chromium, recuperación IndexedDB real en Chromium y Firefox y persistencia de claves/OPFS en ambos navegadores.
- GitHub Pages: despliegue `48501995974`, `completed success` (10 diciembre 2026).


### Riesgo pendiente: persistencia del almacenamiento web — 10 diciembre 2026

- La inspección del código confirma que Mi Garaje no invoca `navigator.storage.persist()` ni consulta actualmente `navigator.storage.persisted()`.
- Los datos activos, adjuntos, claves y copias internas siguen sujetos a las cuotas y políticas del navegador. La aplicación no puede impedir que el usuario borre los datos del sitio; además, en navegadores que aplican desalojos de almacenamiento bajo presión de espacio, el origen puede perder datos si no obtiene persistencia.
- Se documenta esta limitación en `README-SEGURIDAD.md`. No se ha añadido ninguna solicitud automática de permisos ni se ha cambiado el almacenamiento.
- Posible mejora: ofrecer en Ajustes una acción explícita «Solicitar protección del almacenamiento», mostrar si el navegador concede o deniega la persistencia y mantener siempre el aviso de que las copias externas siguen siendo necesarias. La solicitud debe partir de una acción del usuario y no prometer que el navegador la concederá.
- **Pendiente de decisión antes de implementar**: no se activará una solicitud de persistencia ni se añadirá un nuevo permiso sin presentar primero el comportamiento y sus límites.


### Cierre de transacciones IndexedDB de claves — Build88 — 10 diciembre 2026

- La auditoría del almacén `MiGarajeBackupKeys1` detectó que las operaciones de guardar, leer y borrar claves no gestionaban explícitamente el evento `abort`.
- Se centralizó el cierre de cada conexión y la finalización única de cada promesa ante `complete`, `error` o `abort`. Los errores síncronos al iniciar operaciones también se propagan sin dejar la conexión abierta.
- La lectura ahora espera a que la transacción termine correctamente antes de devolver la clave, en lugar de resolver solo con el evento de lectura.
- No se cambia el formato criptográfico, el nombre de la base de datos, las claves existentes ni los datos/copias reales.
- Build88: Mi Garaje 4.7.64 · compilación 88; caché `mi-garaje-shell-v88`; `app.js?v=88`.
- Estado actualizado en el apartado «Resultado Build88»: validación CI y publicación completadas correctamente.


### Resultado Build88 — 10 diciembre 2026

- Prueba ampliada del almacén IndexedDB de claves: operaciones de guardado, lectura y borrado completan correctamente; abortos simulados de las tres operaciones rechazan y cierran las conexiones.
- Validación final: workflow `48505156391`, **completed success**. Incluye pruebas estáticas, restauración/transacciones, smoke test Chromium, recuperación IndexedDB real en Chromium y Firefox y persistencia de claves/OPFS en ambos navegadores.
- GitHub Pages: despliegue `48505155224`, **completed success**.
- Versión publicada: Mi Garaje 4.7.64 · compilación 88.
- No se han alterado datos activos, adjuntos, copias ni claves existentes.


### Revisión de confirmación de guardado y compensaciones — 10 diciembre 2026

- Se inspeccionaron los puntos de llamada a `save()` en `app.js`: las operaciones de alta, edición, borrado, importación de historial, recordatorios y avisos esperan el resultado y detienen el cierre del formulario o la confirmación visual cuando el guardado devuelve `false`.
- La función central serializa el estado antes de escribir, actualiza el snapshot únicamente tras una escritura correcta y, ante error, intenta restaurar en memoria el último snapshot confirmado. Si no puede verificar el almacenamiento o adquirir Web Locks, bloquea las escrituras (fail-closed).
- Las operaciones que coordinan registros y adjuntos realizan compensaciones explícitas; si la compensación no se puede confirmar, activan la protección de recuperación en lugar de afirmar que todo se ha revertido.
- Esta revisión no sustituye pruebas de fallo físico del dispositivo ni una auditoría formal de todos los flujos de negocio. La prueba automatizada existente cubre las rutas de guardado y concurrencia en el entorno de CI.
- No se modificó código funcional ni se accedió a datos reales, documentos, copias o claves.


### Observación de auditoría: diagnóstico del listado de copias internas — 10 diciembre 2026

- `listLocalBackups()` recorre las entradas OPFS y omite silenciosamente los archivos que no puede leer o cuyo envelope no coincide con el formato esperado. El listado tampoco comprueba hasta que el usuario abre una copia si existe su clave AES-GCM correspondiente en IndexedDB y si el contenido descifra y valida.
- Por tanto, una copia dañada o sin clave puede no aparecer en el listado, o aparecer como disponible hasta que se intenta revisar. Esto no demuestra que haya copias reales dañadas; es una limitación del diagnóstico y de la visibilidad de errores.
- La eliminación de una copia conserva deliberadamente la clave si falla la retirada del archivo. Esa situación puede dejar una clave residual; no se debe eliminar automáticamente porque una limpieza incorrecta podría destruir la única posibilidad de descifrado de un archivo aún existente.
- Mejora implementada en Build89: diagnóstico de solo lectura que enumera archivos, valida el sobre, comprueba la existencia de la clave y descifra/verifica el contenido. Identifica copias correctas, no verificables, claves ausentes y claves residuales sin borrar ni reparar automáticamente nada.
- Las pruebas simuladas cubren archivos corruptos, claves ausentes, IDs incoherentes y claves residuales. Un ID válido extraído del nombre del archivo evita clasificar como huérfana una clave que podría pertenecer a un sobre dañado.

### Build89 — diagnóstico no destructivo de copias internas (10 diciembre 2026)

- Versión: Mi Garaje 4.7.65 · compilación 89; caché `mi-garaje-shell-v89`; script `app.js?v=89`.
- Nuevo botón «Diagnosticar copias» en el panel de copias internas.
- Comprueba cada archivo OPFS: formato del sobre, límite de tamaño, coincidencia del identificador con el nombre, presencia de clave IndexedDB, descifrado AES-GCM y validación estructural del contenido.
- Informa de claves residuales sin archivo asociado, sin eliminarlas.
- La función es de solo lectura: no borra, repara, poda ni sobrescribe archivos o claves.
- Test `tests/backup-diagnostic.test.mjs`: escenarios simulados de copia correcta, clave ausente, JSON dañado, ID/nombre incoherente y clave residual.
- Validación CI final: workflow `48517192251`, **completed success**. Incluye smoke test Chromium, recuperación IndexedDB real en Chromium y Firefox y verificación de claves cifradas/OPFS en ambos navegadores.
- GitHub Pages: despliegue `48517190537`, **completed success**.
- No se han leído ni modificado copias reales, datos activos, adjuntos ni claves del usuario.



### Verificación final Build89 — 10 diciembre 2026

- Se afinó la correlación de claves residuales: el diagnóstico registra el ID válido del nombre del archivo antes de inspeccionar el sobre. Si el sobre está dañado, no atribuye automáticamente su posible clave a un residuo huérfano.
- La prueba cubre un sobre dañado con una clave coincidente y una clave realmente residual.
- Validación CI final: workflow `48517192251`, **completed success**.
- GitHub Pages final: despliegue `48517190537`, **completed success**.
- El diagnóstico sigue siendo de solo lectura y no se ha ejecutado contra el perfil real del usuario.


### Siguiente decisión de seguridad: cifrado de datos activos y documentos — propuesta, no implementada

**Situación actual:** el estado principal se guarda en `localStorage.garage` y los documentos adjuntos como Blob en IndexedDB sin cifrado de aplicación. El cifrado AES-GCM actual protege las copias de seguridad, no esos almacenes activos. No se ha observado transmisión de estos datos a un servidor.

**Propuesta preferente: protección local opcional mediante contraseña**
- Activación voluntaria desde Ajustes, con explicación clara de que la contraseña será necesaria para desbloquear la aplicación en ese perfil.
- Derivar una clave con Web Crypto PBKDF2-HMAC-SHA-256 y salt aleatorio por instalación; usar AES-GCM con IV aleatorio nuevo por operación. La iteración concreta se fijará tras medir rendimiento en móviles modestos y probar compatibilidad.
- Migrar estado y adjuntos a un almacén cifrado; no guardar copias paralelas permanentes en claro una vez verificada la migración.
- Desbloqueo explícito, bloqueo manual y bloqueo automático configurable tras inactividad; limpiar referencias temporales, vistas previas y URLs Blob al bloquear.
- No enviar contraseña ni datos a terceros. Mantener el modo sin cuenta y sin servidor.
- La contraseña olvidada no se puede recuperar por el proveedor. Antes de activar, exigir una copia externa verificada y ofrecer un mecanismo de recuperación independiente cuya clave el usuario conserve fuera del dispositivo.

**Plan técnico obligatorio antes de tocar datos**
1. Diseñar esquema versionado, KDF, autenticación de metadatos y límites de memoria/tamaño.
2. Implementar una migración transaccional reanudable con diario; bloquear escrituras durante migración y verificar descifrado de cada registro/adjunto antes del cambio definitivo.
3. Preparar rollback probado ante cierre de pestaña, cuota agotada, error de IndexedDB, fallo de escritura y pérdida de energía simulada.
4. Mantener compatibilidad de importación/exportación y recuperación de copias antiguas.
5. Añadir tests de vectores criptográficos, contraseña errónea, datos alterados, migración interrumpida y bloqueo/desbloqueo en Chromium y Firefox.
6. No borrar el almacenamiento antiguo ni activar el nuevo modo en una instalación existente hasta que el usuario haya creado una copia externa verificada y acepte expresamente la migración.

**Alternativas y límites**
- Clave no exportable ligada al perfil: más cómoda, pero no protege suficientemente si se copia el perfil del navegador y puede perderse al limpiar datos.
- Cifrado del dispositivo/OS: buena capa complementaria, pero no protege perfiles compartidos ni un perfil desbloqueado.
- Ningún cifrado en cliente protege frente a XSS o código malicioso que se ejecute en el mismo origen mientras la app está desbloqueada.

**Puerta de aprobación:** no se implementará ni migrará ningún dato hasta que el usuario elija expresamente si quiere protección con contraseña, acepte la consecuencia de pérdida irrecuperable si pierde contraseña y recuperación, y apruebe el comportamiento de bloqueo automático. La propuesta no cambia la aplicación actual.
