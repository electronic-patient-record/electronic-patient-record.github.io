# InterSystems TrakCare

Un sistema de información hospitalaria usado en muchos países.

Nota basada en fuentes públicas, leída el 4 de noviembre de 2026. Nada de lo que aquí figura se verificó usando el producto. Las afirmaciones de los proveedores son solo afirmaciones. Esto no es una reseña de producto, y «no encontrado» solo significa que las fuentes leídas no lo indicaban.

## Qué es

TrakCare lo fabrica InterSystems, una empresa privada con sede en Boston, y está construido sobre su plataforma IRIS for Health. El proveedor afirma que se usa en más de 600 hospitales de 29 países, algo que no se contó de forma independiente. Las pruebas públicas abarcan Escocia, Inglaterra, Irlanda, Australia y Asia.

## Entornos asistenciales

La atención aguda y ambulatoria es su núcleo. Se informa de uso en salud mental en Escocia e Irlanda. No se encontró atención comunitaria ni primaria.

## Comparación

| Aspecto | InterSystems TrakCare | Este proyecto hoy |
|---|---|---|
| Alcance | Sistema hospitalario, con programación de citas, órdenes y administración de salud mental | Esqueleto: identidad, consentimiento, alergias, observaciones, derivaciones, auditoría |
| Interoperabilidad | FHIR, SMART on FHIR y perfiles del NHS (proveedor) | Lecturas FHIR R4 y R5 de tres recursos; ADT de HL7 v2 entrante |
| Celular y acceso del paciente | Afirmación de «móvil primero» (proveedor) | Diseño para celular y portal del paciente sin construir |

## Implicaciones para este proyecto

Las dificultades notificadas en la puesta en marcha se centraron en la calidad de los datos y en los informes de tiempos de espera, por lo que los datos de migración deberían probarse pronto. El despliegue por juntas en Escocia es un modelo de implantación por fases según el entorno.

[Leer la nota completa, con fuentes (en inglés)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/intersystems-trakcare/index.md) · [Todas las comparaciones](@/comparar/)
