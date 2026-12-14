# Guía de usabilidad para un CRUD

Aplica las siguientes reglas de usabilidad y accesibilidad al proyecto de esta carpeta:

- Analiza primero la estructura del proyecto, sus componentes, tipos TypeScript, formularios y peticiones a `json-server` para utilizar exactamente los nombres de entidades (`[nombre de tu entidad, ej. películas/productos]`), campos y operaciones ya existentes.
- Mantén intactas las llamadas `fetch`, los estados de React, las interfaces TypeScript y las dependencias actuales del proyecto, centrando los cambios exclusivamente en la presentación (`className`) y la accesibilidad.
- Agrupa el buscador, los filtros existentes y el botón de creación dentro de una sección dedicada (`<section aria-label="Acciones">`) con una alineación clara.
- Añade `noValidate` en `<form>` para gestionar las validaciones desde React, agrupa cada campo con espaciado uniforme y coloca juntos los botones «Guardar» (principal) y «Cancelar» (secundario).
- Muestra un mensaje claro y centrado dentro de una tarjeta cuando todavía no existan `[entidades]` registrados o cuando la búsqueda actual no devuelva coincidencias.
- Muestra un spinner animado durante las operaciones asíncronas y deshabilita temporalmente el botón de envío para impedir envíos duplicados.
- Muestra los mensajes de error cerca del formulario o del campo concreto que requiere corrección, indicando exactamente qué dato debe ajustarse.
- Muestra avisos de confirmación tras completar operaciones CRUD (reutilizando el sistema de notificaciones si existe) y solicita confirmación antes de ejecutar un borrado.
- Añade indicadores de foco claros en todos los elementos interactivos mediante `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600`.
- Vincula cada `<label htmlFor="...">` con el `id` de su campo correspondiente y conecta los textos de ayuda o error mediante `aria-describedby`.
- Añade `role="alert"` en los mensajes de error, `role="status"` con `aria-live="polite"` en los indicadores de carga o avisos informativos y `aria-busy` en las zonas que estén procesando datos.
- Incluye `scope="col"` en cada `<th>` de las tablas, oculta los iconos decorativos con `aria-hidden="true"` y añade `aria-label` descriptivo en los botones que solo contengan un icono.
- Configura los modales con `role="dialog"`, `aria-modal="true"`, un título accesible conectado con `aria-labelledby` y un botón visible para cerrarlos.
- Construye primero la vista para pantallas estrechas y adapta progresivamente el diseño usando los breakpoints de Tailwind (`sm:`, `md:` y `lg:`).
- Aplica `flex flex-wrap items-center gap-3` en la barra de acciones para que el buscador y los botones salten de línea automáticamente en móviles.
- Envuelve la tabla en un contenedor `overflow-x-auto` para permitir deslizar horizontalmente en pantallas estrechas manteniendo legibles todas las columnas.
- Organiza los campos de formulario en 1 columna en móvil y 2 en pantallas medianas (`grid grid-cols-1 md:grid-cols-2 gap-4`); si existen tarjetas de resumen, organízalas con `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4`.
- Comprueba en el navegador (móvil, tablet y escritorio con F12 y navegación por teclado) todas las operaciones CRUD junto a `json-server`, y valida el código ejecutando `npx tsc --noEmit` y `npm run build`.
