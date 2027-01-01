# Status

Buildstatus, beoordelingsstatus en projectcijfers.

Een momentopname van 1 januari 2027. De actuele versie is de gegenereerde [implementatiestatus](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/14-implementation-status.md), en het [wijzigingslogboek](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/CHANGELOG.md) vermeldt wat elke wijziging niet heeft gedaan of geverifieerd.

## Samenvatting

Het project is een geraamte. Er is code voor de onderdelen onder „Gebouwd” op de [functiepagina](@/functies/). Het grootste deel van het klinisch dossier is nog niet gebouwd.

## Veiligheid en beoordeling

- Er is nog geen Clinical Safety Officer aangewezen, dus **geen enkel gevaar is geaccepteerd of gesloten**.
- De tabellen met rollen en machtigingen zijn een eerste concept en zijn niet klinisch beoordeeld.
- Geen clinicus, jurist of functionaris voor gegevensbescherming heeft de specificaties beoordeeld.
- Vertalingen worden door een machine geschreven totdat een spreker ze heeft nagekeken.
- Het [gevarenlogboek](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/governance/clinical-safety/hazard-log.csv) is openbaar.

## Cijfers

Geteld in de broncodeboom. Testcijfers tellen geschreven tests, niet tests die in een bepaalde run slagen.

| Feit | Waarde |
|---|---|
| Versie van de service | 0.10.0 |
| Versie van de matcher | 0.14.0 |
| Versie van de gebruikersinterface | 0.10.0 |
| Databasemigraties | 66 |
| Routeregistraties | 174 |
| Servicetests | 1086, plus 407 die een database nodig hebben |
| Matchertests | 170 |
| Unittests van de gebruikersinterface | 882 |
| End-to-endtests van de gebruikersinterface | 234 |
| Afgeronde taken | 468 |
| Openstaande taken | 528 |
