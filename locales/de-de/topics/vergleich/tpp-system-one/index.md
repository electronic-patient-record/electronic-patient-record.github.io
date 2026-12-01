# TPP SystmOne

Ein zentral gehostetes englisches klinisches System, stark in der Hausarztversorgung.

Notiz auf Grundlage öffentlicher Quellen, gelesen am 4. November 2026. Nichts davon wurde durch die Nutzung des Produkts überprüft. Aussagen von Anbietern sind nur Behauptungen. Dies ist kein Produkttest, und „nicht gefunden“ bedeutet lediglich, dass die gelesenen Quellen es nicht erwähnten.

## Was es ist

SystmOne wird von The Phoenix Partnership (TPP) in Leeds hergestellt. Es ist modular und zentral gehostet, mit Modulen für Hausarztpraxen, Gemeinde, Kindergesundheit, psychische Gesundheit, Krankenhaus und Gefängnisse. Die Zahlen der Hausarztpraxen schwanken je nach Quelle.

## Versorgungsbereiche

Die Primärversorgung ist der Kernmarkt. Module für Gemeinde und psychische Gesundheit sind im Einsatz. Das Ausmaß der Einführung in der Akutversorgung wurde nicht gefunden.

## Vergleich

| Bereich | TPP SystmOne | Dieses Projekt heute |
|---|---|---|
| Umfang | Modulare Akte über Versorgungsbereiche hinweg, zentral gehostet | Gerüst: Identität, Einwilligung, Allergien, Beobachtungen, Überweisungen, Audit |
| Interoperabilität | API je Anwendung; Weitergabe je Organisation, mit festgehaltener Grundlage | FHIR-R4- und R5-Lesezugriffe für drei Ressourcen; eingehendes HL7-v2-ADT |
| Mobil und Patientenzugang | Touch-optimiert mobil, mit und ohne Verbindung (Anbieter, ohne Datum) | Mobiles Layout und Patientenportal nicht gebaut |

## Folgerungen für dieses Projekt

Dokumentierte Fehler im Jahr 2018 zeigen, dass eine festgehaltene Präferenz durchgängig getestet werden sollte. Die Weitergabe könnte als zwei ausdrückliche Richtungen modelliert werden, jede mit festgehaltener Grundlage, und der Rechtsstatus in der psychischen Gesundheit als Eintrag und nicht als Kennzeichen.

[Die vollständige Notiz mit Quellen lesen (auf Englisch)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/tpp-system-one/index.md) · [Alle Vergleiche](@/vergleich/)
