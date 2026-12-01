# Handledning

Så hämtar du koden och kör en patientmatchning.

Stegen använder exempeldata. Använd inga verkliga patientuppgifter. Du behöver [Git](https://git-scm.com/) och [Rust](https://rustup.rs/); kodförvaret låser Rust-versionen, och rätt version installerar sig själv.

## Steg 1: hämta koden

```sh
git clone https://github.com/electronic-patient-record/electronic-patient-record.git
cd electronic-patient-record/electronic-patient-record-matcher-with-rust
```

## Steg 2: skapa två journaler

Patientmatchning bedömer om två journaler gäller samma person. Skapa en fil som heter `a.json`:

```json
{"names":[{"family":"Rivers","given":["Morgan"]}],"birth_date":"1980-02-14"}
```

Skapa en fil som heter `b.json` med ett skrivfel i förnamnet:

```json
{"names":[{"family":"Rivers","given":["Morgen"]}],"birth_date":"1980-02-14"}
```

## Steg 3: kör matcharen

```sh
cargo run -- a.json b.json
```

Utdata innehåller ett beslut och ett resultat för varje fält:

```json
{ "score": 0.98, "decision": "auto_link", "fields": [
  { "field": "family_name", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "given_name", "similarity": 0.93, "note": "similarity 0.93" },
  { "field": "birth_date", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "sex", "similarity": null, "note": "sex unknown on one or both records" }
] }
```

Utdatat ovan är förkortat. `sex` saknas, så dess likhet är `null` och det lämnas utanför poängen.

## Steg 4: ta bort ett fält

Ta bort fältet `"birth_date"` ur `b.json`, så att JSON förblir giltig, och kör igen. Namnen stämmer fortfarande och poängen förblir hög, men beslutet ändras till `review`, vilket kräver att en människa kontrollerar. `conflicts` anger skälet: `birth date not available to confirm the link`.

De här tröskelvärdena har inte validerats.

## Steg 5: kör testerna

```sh
cargo test
```

## Steg 6: nästa steg

- **Klinikergränssnitt:** kör `pnpm install` och sedan `pnpm dev` i `electronic-patient-record-ui-with-svelte`. Det kräver Node 26 och pnpm, och API:et för levande data.
- **API:et:** det kräver inloggning och behöver därför en identitetsleverantör. [README](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/README.md) har kommandona, och [Keycloak för utveckling](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/operations/keycloak/README.md) har resten.
- **Specifikationen:** börja vid [indexet](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/index.md).
- **Bidra:** se [om](@/om/).
