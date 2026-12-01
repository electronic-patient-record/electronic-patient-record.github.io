# EMIS

Un importante sistema inglés para médicos de familia y atención comunitaria.

Nota basada en fuentes públicas, leída el 4 de noviembre de 2026. Nada de lo que aquí figura se verificó usando el producto. Las afirmaciones de los proveedores son solo afirmaciones. Esto no es una reseña de producto, y «no encontrado» solo significa que las fuentes leídas no lo indicaban.

## Qué es

EMIS fabrica EMIS Web, EMIS-X y la aplicación Patient Access. Su propiedad cambió en 2023 y de nuevo en 2026. Según la prensa, más de la mitad de los consultorios de medicina general de Inglaterra usan EMIS Web, algo que debe leerse como una estimación.

## Entornos asistenciales

La atención primaria es su mercado principal. La atención comunitaria es un producto con nombre propio. No se encontró uso en atención aguda en las fuentes leídas.

## Comparación

| Aspecto | EMIS | Este proyecto hoy |
|---|---|---|
| Alcance | Historias de medicina general y comunitarias | Esqueleto: identidad, consentimiento, alergias, observaciones, derivaciones, auditoría |
| Interoperabilidad | FHIR mediante GP Connect, e IM1 | Lecturas FHIR R4 y R5 de tres recursos; ADT de HL7 v2 entrante |
| Celular y acceso del paciente | EMIS-X Mobile y la aplicación Patient Access | Diseño para celular y portal del paciente sin construir |

## Implicaciones para este proyecto

Se notificaron interrupciones en 2024 y 2026, por lo que debería especificarse un modo degradado, con acceso de solo lectura y un respaldo en papel. Las cartas no entregadas deberían señalarse y debería registrarse el acuerdo en que se basa cada intercambio.

[Leer la nota completa, con fuentes (en inglés)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/emis/index.md) · [Todas las comparaciones](@/comparar/)
