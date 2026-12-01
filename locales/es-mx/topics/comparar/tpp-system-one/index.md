# TPP SystmOne

Un sistema clínico inglés alojado de forma centralizada, fuerte en medicina general.

Nota basada en fuentes públicas, leída el 4 de noviembre de 2026. Nada de lo que aquí figura se verificó usando el producto. Las afirmaciones de los proveedores son solo afirmaciones. Esto no es una reseña de producto, y «no encontrado» solo significa que las fuentes leídas no lo indicaban.

## Qué es

SystmOne lo fabrica The Phoenix Partnership (TPP) en Leeds. Es modular y está alojado de forma centralizada, con módulos de medicina general, atención comunitaria, salud infantil, salud mental, hospitales y prisiones. Las cifras de consultorios de medicina general varían según la fuente.

## Entornos asistenciales

La atención primaria es su mercado principal. Los módulos comunitario y de salud mental están en uso. No se encontró la escala de adopción en atención aguda.

## Comparación

| Aspecto | TPP SystmOne | Este proyecto hoy |
|---|---|---|
| Alcance | Registro modular para todos los entornos asistenciales, alojado de forma centralizada | Esqueleto: identidad, consentimiento, alergias, observaciones, derivaciones, auditoría |
| Interoperabilidad | API por aplicación; intercambio por organización, con una base registrada | Lecturas FHIR R4 y R5 de tres recursos; ADT de HL7 v2 entrante |
| Celular y acceso del paciente | Móvil optimizado para pantallas táctiles, con y sin conexión (proveedor, sin fecha) | Diseño para celular y portal del paciente sin construir |

## Implicaciones para este proyecto

Los errores documentados en 2018 indican que una preferencia registrada debería probarse de extremo a extremo. El intercambio podría modelarse como dos direcciones explícitas, cada una con una base registrada, y el estatus legal en salud mental como un registro y no como una marca.

[Leer la nota completa, con fuentes (en inglés)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/tpp-system-one/index.md) · [Todas las comparaciones](@/comparar/)
