# Tutorial

Cómo descargar el código y ejecutar una vinculación de pacientes.

Los pasos usan datos de ejemplo. No use datos reales de pacientes. Necesita [Git](https://git-scm.com/) y [Rust](https://rustup.rs/); el repositorio fija la versión de Rust y la correcta se instala sola.

## Paso 1: obtener el código

```sh
git clone https://github.com/electronic-patient-record/electronic-patient-record.git
cd electronic-patient-record/electronic-patient-record-matcher-with-rust
```

## Paso 2: crear dos registros

La vinculación de pacientes evalúa si dos registros se refieren a la misma persona. Cree un archivo llamado `a.json`:

```json
{"names":[{"family":"Rivers","given":["Morgan"]}],"birth_date":"1980-02-14"}
```

Cree un archivo llamado `b.json` con un error de escritura en el nombre de pila:

```json
{"names":[{"family":"Rivers","given":["Morgen"]}],"birth_date":"1980-02-14"}
```

## Paso 3: ejecutar el vinculador

```sh
cargo run -- a.json b.json
```

La salida contiene una decisión y un resultado para cada campo:

```json
{ "score": 0.98, "decision": "auto_link", "fields": [
  { "field": "family_name", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "given_name", "similarity": 0.93, "note": "similarity 0.93" },
  { "field": "birth_date", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "sex", "similarity": null, "note": "sex unknown on one or both records" }
] }
```

La salida anterior está abreviada. Falta `sex`, así que su similitud es `null` y se excluye de la puntuación.

## Paso 4: quitar un campo

Elimine el campo `"birth_date"` de `b.json`, manteniendo válido el JSON, y ejecútelo de nuevo. Los nombres siguen coincidiendo y la puntuación sigue siendo alta, pero la decisión cambia a `review`, que exige que una persona lo compruebe. `conflicts` da el motivo: `birth date not available to confirm the link`.

Estos umbrales no se han validado.

## Paso 5: ejecutar las pruebas

```sh
cargo test
```

## Paso 6: siguientes pasos

- **Interfaz para clínicos:** en `electronic-patient-record-ui-with-svelte`, ejecute `pnpm install` y luego `pnpm dev`. Necesita Node 26 y pnpm, y la API para ver datos en vivo.
- **La API:** exige inicio de sesión, por lo que necesita un proveedor de identidad. El [README](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/README.md) tiene los comandos, y [Keycloak para desarrollo](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/operations/keycloak/README.md) tiene el resto.
- **La especificación:** empiece en el [índice](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/index.md).
- **Contribuir:** consulte [acerca de](@/acerca-de/).
