# Historia clínica electrónica de código abierto

Software para historias clínicas longitudinales de pacientes, desarrollado en público con licencias abiertas.

El proyecto desarrolla una historia clínica electrónica (HCE) con una especificación publicada, código fuente y un registro de peligros clínicos. Los requisitos de diseño incluyen un registro clínico de solo adición, la auditoría de todos los accesos y una vinculación de pacientes que deja constancia de los motivos de cada decisión. La mayor parte de la funcionalidad prevista aún no está construida, y el software no es adecuado para uso clínico.

## Principios de diseño

### Registro clínico de solo adición

Una corrección crea una nueva versión. El original sigue disponible para los lectores autorizados.

### Vinculación de pacientes explicable

El vinculador informa de sus motivos campo por campo. Los datos ausentes se registran como ausentes y no se tratan como coincidencia.

### Auditoría de todos los accesos

Las lecturas y las escrituras se auditan, con usuario, registro y finalidad. El rastro de auditoría está encadenado mediante hashes para que pueda detectarse cualquier alteración.

### Documentación pública del proyecto

El código, la especificación, la investigación y el registro de peligros son públicos. Cada entrada del registro de cambios indica lo que no se hizo o no se verificó.

## Siguientes pasos

### Visión general

Consulte los [beneficios](@/beneficios/) y la [comparación](@/comparar/) con otros sistemas.

### Evaluación

El [tutorial](@/tutorial/) ejecuta una vinculación de pacientes con datos de ejemplo.

### Contribución

El proyecto necesita clínicos y un responsable de seguridad clínica. Consulte [acerca de](@/acerca-de/).

## Estado actual

El proyecto es un esqueleto previo a su publicación. Algunos componentes funcionan y tienen pruebas, pero no existe una historia clínica operativa, y el software no debe usarse para la atención de pacientes. La [página de estado](@/estado/) enumera lo que está y lo que no está construido.
