# Guía de estilos para un CRUD con Tailwind CSS

Aplica las siguientes pautas de diseño al proyecto de esta carpeta mediante la última versión de Tailwind CSS:

- Verifica si Tailwind está instalado; si falta, instálalo con `@tailwindcss/vite`, regístralo en `vite.config.ts`, añade `@import "tailwindcss";` junto a `@layer base { body { @apply bg-slate-100 text-slate-900 antialiased; } }` en `src/index.css` e impórtalo en `main.tsx`.
- Utiliza tonos `slate` o `gray` para fondos, textos y bordes; reserva `blue` para las acciones principales y `red` para las acciones destructivas como eliminar.
- Sustituye los objetos de estilos inline (`Record<Variante, CSSProperties>`) por mapas de clases completas en TypeScript (`Record<Variante, string>`) para botones, badges e inputs.
- Escribe siempre nombres de clase completos de Tailwind en `className` y usa diccionarios o condicionales explícitos para estilos dinámicos.
- Representa los valores de `[campo categórico, ej. género/estado]` mediante badges redondeados (`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border`) con colores contrastados asignados a cada valor real del proyecto.
- Unifica el aspecto de todos los botones, campos, tarjetas, modales y spinners reutilizando los componentes ya creados en el proyecto.
- Estructura la aplicación con una cabecera superior (`bg-white border-b border-slate-200 shadow-sm`) y un área principal centrada con ancho máximo limitado (`mx-auto w-full max-w-5xl px-4 py-6`).
- Destaca el título principal del CRUD de `[nombre de tu entidad]` con tipografía amplia y negrita (`text-2xl font-bold text-slate-900`) y separa cada zona de trabajo con subtítulos claros.
- Presenta los listados y bloques principales dentro de tarjetas blancas con bordes suaves (`border border-slate-200`), esquinas redondeadas (`rounded-xl`) y sombra discreta (`shadow-sm`).
- Diferencia la cabecera de la tabla con fondo pizarra (`bg-slate-200 text-slate-800`) frente al cuerpo con filas alternas (*zebra* en tonos suaves como `even:bg-slate-50` o `even:bg-blue-50/40`) y resalta la fila activa con `hover:bg-slate-100`.
- Destaca el botón principal de creación («Nuevo/a `[entidad]`») con relleno azul sólido (`bg-blue-600 text-white`), dejando las acciones secundarias con estilo neutro y «Eliminar» en rojo (`bg-red-600 text-white`).
- Aplica estados `hover`, `active`, `focus-visible` y `disabled` con transiciones suaves (`transition-colors duration-200`) en botones, enlaces, filas e inputs.
- Añade estados visuales de carga en los spinners (`animate-spin`) y en los botones deshabilitados (`disabled:opacity-50 disabled:cursor-not-allowed`).
