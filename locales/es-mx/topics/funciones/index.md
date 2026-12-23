# Funciones

Funcionalidad construida hasta la fecha y funcionalidad diseñada pero no construida.

Todo lo que figura en «Construido» tiene código y pruebas en el repositorio. Nada de ello ha sido revisado clínicamente ni validado para la atención.

## Construido

### Identidad del paciente

Alta y búsqueda, con comprobación de duplicados. Se admiten tanto la fusión como su reversión.

### Vinculación explicable

Un vinculador en Rust puro, con motivos para cada campo. Nunca vincula automáticamente a gemelos y se niega a hacerlo cuando faltan pruebas.

### Control de acceso

Roles, relaciones asistenciales, consentimiento, finalidad de uso y «rompe el cristal», decididos en el servicio.

### Auditoría encadenada por hashes

Cada lectura y escritura, en un rastro protegido por disparadores de la base de datos y verificable mediante una ruta.

### Datos clínicos iniciales

Alergias, observaciones, fotografías de pacientes y solicitudes de rectificación. Las constantes vitales muestran cuándo se midió cada una y cuándo se escribió. También una lista de problemas, implantes, resultados de pruebas con firma del clínico y etiquetas de seguridad que enmascaran algunas entradas.

### Notificaciones de fallecimiento

Un fallecimiento se almacena como una notificación con su fuente y su motivo, y solo una persona puede confirmarla o retirarla. Mientras una notificación está vigente retiene los eventos salientes, y un fallecimiento confirmado detiene el acceso de los representantes y el inicio de sesión del propio paciente. Ningún clínico ni persona en duelo ha revisado esto.

### Necesidades y ajustes razonables

Lo que una persona necesita para poder usar la atención, como un intérprete, letra grande o acceso sin escalones, de una lista fija y con una fecha para volver a comprobarlo. Aparece en el banner, el personal lo registra, los pacientes ven y corrigen lo suyo, y está disponible como FHIR Flag. Informa al personal y no cambia nada por sí mismo. Ningún clínico ni persona con discapacidad lo ha revisado.

### Derivaciones de circuito cerrado

Derivaciones con listas de trabajo. Una derivación sin respuesta se marca.

### Interoperabilidad

Lecturas FHIR R4 y R5 de Patient, AllergyIntolerance y Observation. Un flujo ADT de HL7 v2 entrante, con una cola de revisión para los mensajes rechazados.

### Interfaz para clínicos

SvelteKit con un backend para el frontend: el navegador no guarda ningún token. 52 configuraciones regionales escritas por máquina.

## Diseñado, no construido

Cada uno de estos elementos tiene una especificación o una página de investigación, y todavía ningún código.

- Gran parte del registro clínico: encuentros, órdenes, notas y prescripción
- Vías asistenciales diseñadas y rediseñadas por clínicos
- Perfiles de entorno para atención aguda, comunitaria y de salud mental, y vistas por especialidad
- Diseños para celular de el registro
- Un entorno de formación y una [superposición de formación](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/training-overlay/index.md)
- Importación masiva y exportación masiva FHIR
- Copia de seguridad y restauración

Consulte la [investigación](@/investigación/) en que se basan.
