# Handleiding

Hoe u de code downloadt en een patiëntmatch uitvoert.

De stappen gebruiken voorbeeldgegevens. Gebruik geen echte patiëntgegevens. U hebt [Git](https://git-scm.com/) en [Rust](https://rustup.rs/) nodig; de repository legt de Rust-versie vast, en de juiste installeert zichzelf.

## Stap 1: de code ophalen

```sh
git clone https://github.com/electronic-patient-record/electronic-patient-record.git
cd electronic-patient-record/electronic-patient-record-matcher-with-rust
```

## Stap 2: twee dossiers maken

Patiëntmatching beoordeelt of twee dossiers naar dezelfde persoon verwijzen. Maak een bestand met de naam `a.json`:

```json
{"names":[{"family":"Rivers","given":["Morgan"]}],"birth_date":"1980-02-14"}
```

Maak een bestand met de naam `b.json` met een typefout in de voornaam:

```json
{"names":[{"family":"Rivers","given":["Morgen"]}],"birth_date":"1980-02-14"}
```

## Stap 3: de matcher uitvoeren

```sh
cargo run -- a.json b.json
```

De uitvoer bevat een beslissing en een resultaat voor elk veld:

```json
{ "score": 0.98, "decision": "auto_link", "fields": [
  { "field": "family_name", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "given_name", "similarity": 0.93, "note": "similarity 0.93" },
  { "field": "birth_date", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "sex", "similarity": null, "note": "sex unknown on one or both records" }
] }
```

De uitvoer hierboven is ingekort. `sex` ontbreekt, dus de gelijkenis is `null` en het veld wordt uit de score gelaten.

## Stap 4: een veld verwijderen

Verwijder het veld `"birth_date"` uit `b.json`, zodat de JSON geldig blijft, en voer het opnieuw uit. De namen komen nog steeds overeen en de score blijft hoog, maar de beslissing verandert in `review`, wat vereist dat een mens het controleert. `conflicts` geeft de reden: `birth date not available to confirm the link`.

Deze drempels zijn niet gevalideerd.

## Stap 5: de tests uitvoeren

```sh
cargo test
```

## Stap 6: volgende stappen

- **Interface voor clinici:** voer in `electronic-patient-record-ui-with-svelte` `pnpm install` uit en daarna `pnpm dev`. Daarvoor zijn Node 26 en pnpm nodig, en de API voor live gegevens.
- **De API:** ze dwingt inloggen af, dus er is een identiteitsprovider nodig. De [README](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/README.md) bevat de commando’s, en [Keycloak voor ontwikkeling](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/operations/keycloak/README.md) de rest.
- **De specificatie:** begin bij de [index](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/index.md).
- **Bijdragen:** zie [over](@/over/).
