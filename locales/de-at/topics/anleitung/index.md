# Anleitung

So laden Sie den Code herunter und führen einen Patientenabgleich aus.

Die Schritte verwenden Beispieldaten. Verwenden Sie keine echten Patientendaten. Sie brauchen [Git](https://git-scm.com/) und [Rust](https://rustup.rs/); das Repository legt die Rust-Version fest, und die richtige installiert sich selbst.

## Schritt 1: den Code holen

```sh
git clone https://github.com/electronic-patient-record/electronic-patient-record.git
cd electronic-patient-record/electronic-patient-record-matcher-with-rust
```

## Schritt 2: zwei Datensätze anlegen

Der Patientenabgleich prüft, ob sich zwei Datensätze auf dieselbe Person beziehen. Legen Sie eine Datei namens `a.json` an:

```json
{"names":[{"family":"Rivers","given":["Morgan"]}],"birth_date":"1980-02-14"}
```

Legen Sie eine Datei namens `b.json` mit einem Tippfehler im Vornamen an:

```json
{"names":[{"family":"Rivers","given":["Morgen"]}],"birth_date":"1980-02-14"}
```

## Schritt 3: den Abgleich ausführen

```sh
cargo run -- a.json b.json
```

Die Ausgabe enthält eine Entscheidung und ein Ergebnis für jedes Feld:

```json
{ "score": 0.98, "decision": "auto_link", "fields": [
  { "field": "family_name", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "given_name", "similarity": 0.93, "note": "similarity 0.93" },
  { "field": "birth_date", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "sex", "similarity": null, "note": "sex unknown on one or both records" }
] }
```

Die obige Ausgabe ist gekürzt. `sex` fehlt, daher ist seine Ähnlichkeit `null` und es wird aus der Bewertung ausgeschlossen.

## Schritt 4: ein Feld entfernen

Löschen Sie das Feld `"birth_date"` aus `b.json`, sodass das JSON gültig bleibt, und führen Sie den Abgleich erneut aus. Die Namen stimmen weiterhin überein und die Bewertung bleibt hoch, aber die Entscheidung wechselt zu `review`, was eine Prüfung durch einen Menschen verlangt. `conflicts` nennt den Grund: `birth date not available to confirm the link`.

Diese Schwellenwerte wurden nicht validiert.

## Schritt 5: die Tests ausführen

```sh
cargo test
```

## Schritt 6: nächste Schritte

- **Oberfläche für Klinikpersonal:** Führen Sie in `electronic-patient-record-ui-with-svelte` `pnpm install` und dann `pnpm dev` aus. Sie braucht Node 26 und pnpm sowie die API für Live-Daten.
- **Die API:** Sie erzwingt eine Anmeldung und braucht daher einen Identitätsanbieter. Die [README](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/README.md) enthält die Befehle, und [Keycloak für die Entwicklung](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/operations/keycloak/README.md) den Rest.
- **Die Spezifikation:** Beginnen Sie beim [Index](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/index.md).
- **Mitwirken:** Siehe [Über uns](@/über-uns/).
