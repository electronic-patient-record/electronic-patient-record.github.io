# Stand

Build-Stand, Prüfstand und Projektzahlen.

Eine Momentaufnahme vom 25. Dezember 2026. Die aktuelle Fassung ist der erzeugte [Umsetzungsstand](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/14-implementation-status.md), und das [Änderungsprotokoll](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/CHANGELOG.md) nennt, was jede Änderung nicht getan oder überprüft hat.

## Zusammenfassung

Das Projekt ist ein Gerüst. Für die Punkte unter „Gebaut“ auf der [Funktionen-Seite](@/funktionen/) gibt es Code. Der größte Teil der klinischen Akte ist noch nicht gebaut.

## Sicherheit und Prüfung

- Es ist noch keine Beauftragte oder kein Beauftragter für klinische Sicherheit benannt, daher wurde **keine Gefährdung akzeptiert oder geschlossen**.
- Die Tabellen für Rollen und Berechtigungen sind ein erster Entwurf und wurden klinisch nicht geprüft.
- Weder Klinikpersonal noch Juristen noch Datenschutzbeauftragte haben die Spezifikationen geprüft.
- Übersetzungen sind maschinell erstellt, bis Sprechende sie prüfen.
- Das [Gefährdungsprotokoll](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/governance/clinical-safety/hazard-log.csv) ist öffentlich.

## Zahlen

Aus dem Quellbaum gezählt. Die Testzahlen zählen geschriebene Tests, nicht Tests, die in einem bestimmten Lauf bestehen.

| Angabe | Wert |
|---|---|
| Version des Dienstes | 0.6.0 |
| Version des Abgleichs | 0.12.0 |
| Version der Benutzeroberfläche | 0.6.0 |
| Datenbankmigrationen | 63 |
| Routenregistrierungen | 174 |
| Tests des Dienstes | 1430, dazu 387, die eine Datenbank brauchen |
| Tests des Abgleichs | 167 |
| Unit-Tests der Benutzeroberfläche | 711 |
| End-to-End-Tests der Benutzeroberfläche | 227 |
| Erledigte Aufgaben | 372 |
| Offene Aufgaben | 528 |
