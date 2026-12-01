# Guida

Come scaricare il codice ed eseguire un abbinamento di pazienti.

I passaggi usano dati di esempio. Non usare dati reali di pazienti. Servono [Git](https://git-scm.com/) e [Rust](https://rustup.rs/); il repository fissa la versione di Rust e quella giusta si installa da sola.

## Passo 1: ottenere il codice

```sh
git clone https://github.com/electronic-patient-record/electronic-patient-record.git
cd electronic-patient-record/electronic-patient-record-matcher-with-rust
```

## Passo 2: creare due cartelle

L’abbinamento dei pazienti valuta se due cartelle si riferiscono alla stessa persona. Crea un file chiamato `a.json`:

```json
{"names":[{"family":"Rivers","given":["Morgan"]}],"birth_date":"1980-02-14"}
```

Crea un file chiamato `b.json` con un errore di battitura nel nome:

```json
{"names":[{"family":"Rivers","given":["Morgen"]}],"birth_date":"1980-02-14"}
```

## Passo 3: eseguire il modulo di abbinamento

```sh
cargo run -- a.json b.json
```

L’output contiene una decisione e un risultato per ogni campo:

```json
{ "score": 0.98, "decision": "auto_link", "fields": [
  { "field": "family_name", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "given_name", "similarity": 0.93, "note": "similarity 0.93" },
  { "field": "birth_date", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "sex", "similarity": null, "note": "sex unknown on one or both records" }
] }
```

L’output qui sopra è abbreviato. `sex` manca, quindi la sua somiglianza è `null` ed è escluso dal punteggio.

## Passo 4: rimuovere un campo

Elimina il campo `"birth_date"` da `b.json`, mantenendo valido il JSON, ed esegui di nuovo. I nomi corrispondono ancora e il punteggio resta alto, ma la decisione diventa `review`, che richiede il controllo di una persona. `conflicts` ne dà il motivo: `birth date not available to confirm the link`.

Queste soglie non sono state convalidate.

## Passo 5: eseguire i test

```sh
cargo test
```

## Passo 6: prossimi passi

- **Interfaccia per i clinici:** in `electronic-patient-record-ui-with-svelte`, esegui `pnpm install` e poi `pnpm dev`. Richiede Node 26 e pnpm, e l’API per i dati in tempo reale.
- **L’API:** impone l’accesso con credenziali, quindi serve un provider di identità. Il [README](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/README.md) contiene i comandi e [Keycloak per lo sviluppo](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/operations/keycloak/README.md) il resto.
- **La specifica:** parti dall’[indice](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/index.md).
- **Contribuire:** vedi [informazioni](@/informazioni/).
