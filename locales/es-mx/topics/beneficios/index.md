# Beneficios

Beneficios previstos por grupo de usuarios.

Son objetivos de diseño, no resultados medidos. El software no se ha usado en un entorno clínico. Consulte la [página de estado](@/estado/) para ver lo que existe hoy.

## Pacientes

### Registro de accesos

El diseño incluye un registro que muestra qué roles y organizaciones abrieron una historia.

### Aplicación del consentimiento

El servicio comprueba el consentimiento en cada lectura, en lugar de confiar en la interfaz de usuario.

### Solicitudes de rectificación

Un paciente puede solicitar un cambio. La entrada original se conserva junto a él.

## Clínicos

### Registro basado en vías asistenciales

El registro se organiza por vía asistencial, de modo que el alta de un equipo no cierra la atención del paciente.

### Acceso de emergencia

El acceso «rompe el cristal» concede a un clínico que atiende al paciente cuatro horas de acceso de lectura. Se exige un motivo y el acceso se revisa después.

### Visibilidad de los datos ausentes

Los datos ausentes se muestran como desconocidos, con un motivo, y no como «ninguno» ni «normal».

## Organizaciones

### Licencias y portabilidad

Hay cinco licencias abiertas disponibles. FHIR R4 se usa como modelo de datos y como API.

### Registro de peligros publicado

El registro de peligros es público. Solo un responsable de seguridad clínica puede cerrar un peligro.

### Historial de cambios publicado

Cada entrada del registro de cambios público indica lo que no se hizo o no se verificó.

## Desarrolladores

### Desarrollo guiado por la especificación

Un cambio de comportamiento es una sola confirmación (commit) que contiene una edición de la especificación, una del código y una de las pruebas.

### Pruebas de censo

Las pruebas automáticas fallan cuando se añade una ruta, una columna o un permiso sin haberlo contabilizado.

### Pila tecnológica

Rust y loco.rs, PostgreSQL 18, SvelteKit y Svelte 5, Lily Design System.

## Uso internacional

Las normas nacionales se guardan en paquetes, no en el núcleo. La interfaz para clínicos tiene 10 configuraciones regionales, escritas por máquina hasta que las revisen hablantes.
