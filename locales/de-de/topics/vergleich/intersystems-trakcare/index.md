# InterSystems TrakCare

Ein Krankenhausinformationssystem, das in vielen Ländern eingesetzt wird.

Notiz auf Grundlage öffentlicher Quellen, gelesen am 4. November 2026. Nichts davon wurde durch die Nutzung des Produkts überprüft. Aussagen von Anbietern sind nur Behauptungen. Dies ist kein Produkttest, und „nicht gefunden“ bedeutet lediglich, dass die gelesenen Quellen es nicht erwähnten.

## Was es ist

TrakCare wird von InterSystems hergestellt, einem privaten Unternehmen mit Sitz in Boston, und baut auf dessen Plattform IRIS for Health auf. Der Anbieter gibt an, es werde in mehr als 600 Krankenhäusern in 29 Ländern eingesetzt; das wurde nicht unabhängig gezählt. Öffentliche Belege betreffen Schottland, England, Irland, Australien und Asien.

## Versorgungsbereiche

Die Akut- und die ambulante Versorgung sind der Kern. Ein Einsatz in der psychischen Gesundheit wird aus Schottland und Irland gemeldet. Gemeinde- und Primärversorgung wurden nicht gefunden.

## Vergleich

| Bereich | InterSystems TrakCare | Dieses Projekt heute |
|---|---|---|
| Umfang | Krankenhaussystem mit Terminplanung, Anordnungen und Verwaltung der psychischen Gesundheit | Gerüst: Identität, Einwilligung, Allergien, Beobachtungen, Überweisungen, Audit |
| Interoperabilität | FHIR, SMART on FHIR und NHS-Profile (Anbieter) | FHIR-R4- und R5-Lesezugriffe für drei Ressourcen; eingehendes HL7-v2-ADT |
| Mobil und Patientenzugang | Anspruch „Mobile first“ (Anbieter) | Mobiles Layout und Patientenportal nicht gebaut |

## Folgerungen für dieses Projekt

Die gemeldeten Schwierigkeiten beim Produktivstart betrafen Datenqualität und die Berichte zu Wartezeiten, daher sollten Migrationsdaten früh getestet werden. Die Einführung Board für Board in Schottland ist ein Modell für ein Vorgehen in Stufen je Einrichtungsart.

[Die vollständige Notiz mit Quellen lesen (auf Englisch)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/intersystems-trakcare/index.md) · [Alle Vergleiche](@/vergleich/)
