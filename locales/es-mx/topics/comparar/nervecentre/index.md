# Nervecentre

Una HCE de atención aguda para trusts del NHS, originalmente una plataforma móvil de flujos de trabajo.

Nota basada en fuentes públicas, leída el 4 de noviembre de 2026. Nada de lo que aquí figura se verificó usando el producto. Las afirmaciones de los proveedores son solo afirmaciones. Esto no es una reseña de producto, y «no encontrado» solo significa que las fuentes leídas no lo indicaban.

## Qué es

Nervecentre comenzó como una plataforma móvil para flujos de trabajo clínicos, tareas y observaciones electrónicas. Un artículo de asesoría afirma que ha crecido hasta convertirse en una HCE completa de atención aguda. La prensa especializada informa de contratos largos con varios trusts del NHS de Inglaterra.

## Entornos asistenciales

Las salas de atención aguda tienen las pruebas más sólidas. Se usa en algunos trusts integrados de atención aguda y comunitaria. No se determinó su encaje en salud mental en sentido amplio. No es un sistema para médicos de familia.

## Comparación

| Aspecto | Nervecentre | Este proyecto hoy |
|---|---|---|
| Alcance | HCE de atención aguda, que según se informa abarca prescripción, anotaciones, camas y alta | Esqueleto: identidad, consentimiento, alergias, observaciones, derivaciones, auditoría |
| Interoperabilidad | API FHIR y alineación con BaRS según el proveedor | Lecturas FHIR R4 y R5 de tres recursos; ADT de HL7 v2 entrante |
| Celular y acceso del paciente | Primero los dispositivos de mano | Diseño para celular y portal del paciente sin construir |

## Implicaciones para este proyecto

Deberían priorizarse las reglas de escalado y la generación de tareas por encima del registro de datos. Los informes de Nottingham indican que el wifi, la compatibilidad con dispositivos y el soporte fuera de horario deben tratarse como requisitos para el uso móvil.

[Leer la nota completa, con fuentes (en inglés)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/nervecentre/index.md) · [Todas las comparaciones](@/comparar/)
