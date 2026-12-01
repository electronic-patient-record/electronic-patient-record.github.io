# Alcidion

Un proveedor australiano cotizado de flujo de pacientes, observaciones y asignación de tareas.

Nota basada en fuentes públicas, leída el 4 de noviembre de 2026. Nada de lo que aquí figura se verificó usando el producto. Las afirmaciones de los proveedores son solo afirmaciones. Esto no es una reseña de producto, y «no encontrado» solo significa que las fuentes leídas no lo indicaban.

## Qué es

Alcidion Group cotiza en Australia. Su producto principal es Miya Precision, que describe como una plataforma de eventos FHIR, junto con Miya Observations and Assessments, la antigua Patientrack. Sus mercados son Australia, Nueva Zelanda y el Reino Unido.

## Entornos asistenciales

La atención hospitalaria aguda y el flujo de urgencias son sus puntos fuertes demostrados. No se determinó nada sobre los registros de enfermería comunitaria ni sobre la atención primaria.

## Comparación

| Aspecto | Alcidion | Este proyecto hoy |
|---|---|---|
| Alcance | Módulos de flujo, asignación de tareas, anotaciones, observaciones y seguimiento de resultados | Esqueleto: identidad, consentimiento, alergias, observaciones, derivaciones, auditoría |
| Interoperabilidad | Plataforma de eventos FHIR (proveedor) | Lecturas FHIR R4 y R5 de tres recursos; ADT de HL7 v2 entrante |
| Celular y acceso del paciente | No se encontró en las fuentes leídas | Diseño para celular y portal del paciente sin construir |

## Implicaciones para este proyecto

Los módulos que se compran por separado son una posible vía de adopción. El diseño de derivaciones de circuito cerrado también podría aplicarse a los resultados, y conviene planificar pronto una evaluación.

[Leer la nota completa, con fuentes (en inglés)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/alcidion/index.md) · [Todas las comparaciones](@/comparar/)
