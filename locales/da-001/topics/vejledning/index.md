# Vejledning

Sådan henter du koden og kører en patientmatchning.

Trinnene bruger eksempeldata. Brug ikke rigtige patientdata. Du skal bruge [Git](https://git-scm.com/) og [Rust](https://rustup.rs/); kodelageret fastlåser Rust-versionen, og den rigtige installeres af sig selv.

## Trin 1: hent koden

```sh
git clone https://github.com/electronic-patient-record/electronic-patient-record.git
cd electronic-patient-record/electronic-patient-record-matcher-with-rust
```

## Trin 2: opret to journaler

Patientmatchning vurderer, om to journaler henviser til den samme person. Opret en fil med navnet `a.json`:

```json
{"names":[{"family":"Rivers","given":["Morgan"]}],"birth_date":"1980-02-14"}
```

Opret en fil med navnet `b.json` med en tastefejl i fornavnet:

```json
{"names":[{"family":"Rivers","given":["Morgen"]}],"birth_date":"1980-02-14"}
```

## Trin 3: kør matcheren

```sh
cargo run -- a.json b.json
```

Uddata indeholder en afgørelse og et resultat for hvert felt:

```json
{ "score": 0.98, "decision": "auto_link", "fields": [
  { "field": "family_name", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "given_name", "similarity": 0.93, "note": "similarity 0.93" },
  { "field": "birth_date", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "sex", "similarity": null, "note": "sex unknown on one or both records" }
] }
```

Uddata ovenfor er forkortet. `sex` mangler, så dets lighed er `null`, og det udelades af scoren.

## Trin 4: fjern et felt

Slet feltet `"birth_date"` fra `b.json`, så JSON forbliver gyldig, og kør igen. Navnene stemmer stadig overens, og scoren forbliver høj, men afgørelsen skifter til `review`, hvilket kræver, at et menneske kontrollerer det. `conflicts` giver begrundelsen: `birth date not available to confirm the link`.

Disse tærskler er ikke blevet valideret.

## Trin 5: kør testene

```sh
cargo test
```

## Trin 6: næste skridt

- **Klinikergrænseflade:** kør `pnpm install` og derefter `pnpm dev` i `electronic-patient-record-ui-with-svelte`. Den kræver Node 26 og pnpm samt API’et til levende data.
- **API’et:** det kræver login og skal derfor bruge en identitetsudbyder. [README](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/README.md) har kommandoerne, og [Keycloak til udvikling](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/operations/keycloak/README.md) har resten.
- **Specifikationen:** start ved [indekset](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/index.md).
- **Bidrag:** se [om](@/om/).
