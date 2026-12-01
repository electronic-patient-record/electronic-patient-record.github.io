# System C

Un proveedor británico de software de salud y atención social.

Nota basada en fuentes públicas, leída el 4 de noviembre de 2026. Nada de lo que aquí figura se verificó usando el producto. Las afirmaciones de los proveedores son solo afirmaciones. Esto no es una reseña de producto, y «no encontrado» solo significa que las fuentes leídas no lo indicaban.

## Qué es

Los productos de System C incluyen la HCE CareFlow, antes Medway, BadgerNet Maternity and Neonatal, ChemoCare y los sistemas de atención social Liquidlogic. Graphnet, que suministra historias compartidas, es una empresa distinta de la misma alianza.

## Entornos asistenciales

El proveedor menciona atención aguda, urgencias, quirófanos, consultas externas y farmacia. La maternidad y la neonatología, y la atención social, son puntos fuertes especializados. No se encontró salud mental en las páginas leídas.

## Comparación

| Aspecto | System C | Este proyecto hoy |
|---|---|---|
| Alcance | HCE de atención aguda, farmacia, maternidad y atención social | Esqueleto: identidad, consentimiento, alergias, observaciones, derivaciones, auditoría |
| Interoperabilidad | FHIR según el proveedor; estándares de datos del NHS | Lecturas FHIR R4 y R5 de tres recursos; ADT de HL7 v2 entrante |
| Celular y acceso del paciente | Aplicación Connect (proveedor) | Diseño para celular y portal del paciente sin construir |

## Implicaciones para este proyecto

El alcance debe seguir siendo reducido, ya que una amplitud comparable llevaría años. La seguridad de los medicamentos requiere su propio análisis de peligros. Los productos separados de maternidad y oncología sugieren que las vistas por especialidad pueden necesitar sus propias estructuras de datos.

[Leer la nota completa, con fuentes (en inglés)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/system-c/index.md) · [Todas las comparaciones](@/comparar/)
