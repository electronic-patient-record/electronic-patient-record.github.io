# Oracle Health (Cerner)

La antigua Cerner, ahora parte de Oracle.

Nota basada en fuentes públicas, leída el 4 de noviembre de 2026. Nada de lo que aquí figura se verificó usando el producto. Las afirmaciones de los proveedores son solo afirmaciones. Esto no es una reseña de producto, y «no encontrado» solo significa que las fuentes leídas no lo indicaban.

## Qué es

Oracle compró Cerner, fundada en 1979, en una operación cerrada en junio de 2022 y la rebautizó como Oracle Health. Su producto principal es Millennium. En 2024 Oracle anunció una HCE de nueva generación. Sus mercados incluyen los hospitales estadounidenses, el gobierno de Estados Unidos, el NHS, Canadá, Australia y Suecia.

## Entornos asistenciales

La atención hospitalaria aguda es su mercado principal. No se determinó, a partir de las fuentes leídas, su encaje en urgencias, atención comunitaria, salud mental ni atención primaria.

## Comparación

| Aspecto | Oracle Health (Cerner) | Este proyecto hoy |
|---|---|---|
| Alcance | HCE hospitalaria (Millennium) | Esqueleto: identidad, consentimiento, alergias, observaciones, derivaciones, auditoría |
| Interoperabilidad | FHIR R4, con activación sujeta a aprobación | Lecturas FHIR R4 y R5 de tres recursos; ADT de HL7 v2 entrante |
| Celular y acceso del paciente | No se encontró en las fuentes leídas | Diseño para celular y portal del paciente sin construir |

## Implicaciones para este proyecto

Un inspector general de Estados Unidos informó en 2022 de que un fallo de enrutamiento dejaba órdenes en una cola sin supervisión. Por ello, este proyecto debería probar las órdenes enviadas a destinos sin responsable y definir pronto el comportamiento durante las caídas del sistema.

[Leer la nota completa, con fuentes (en inglés)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/oracle-cerner/index.md) · [Todas las comparaciones](@/comparar/)
