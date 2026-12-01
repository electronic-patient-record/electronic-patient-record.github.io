# Status

Byggestatus, gennemgangsstatus og projekttal.

Et øjebliksbillede fra 5. november 2026. Den aktuelle version er den genererede [implementeringsstatus](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/14-implementation-status.md), og [ændringsloggen](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/CHANGELOG.md) angiver, hvad hver ændring ikke gjorde eller verificerede.

## Oversigt

Projektet er et skelet. Der findes kode til punkterne under „Bygget” på [funktionssiden](@/funktioner/). Det meste af den kliniske journal er endnu ikke bygget.

## Sikkerhed og gennemgang

- Der er endnu ikke udpeget nogen klinisk sikkerhedsansvarlig, så **ingen risiko er blevet accepteret eller lukket**.
- Tabellerne over roller og tilladelser er et første udkast og er ikke gennemgået klinisk.
- Ingen kliniker, jurist eller databeskyttelsesrådgiver har gennemgået specifikationerne.
- Oversættelser er maskinskrevne, indtil en taler har gennemgået dem.
- [Risikologgen](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/governance/clinical-safety/hazard-log.csv) er offentlig.

## Tal

Talt fra kildetræet. Testtallene tæller skrevne tests, ikke tests, der består i en given kørsel.

| Oplysning | Værdi |
|---|---|
| Tjenestens version | 0.1.0 |
| Matcherens version | 0.7.0 |
| Brugergrænsefladens version | 0.1.0 |
| Databasemigreringer | 26 |
| Routeregistreringer | 79 |
| Tjenestetests | 631 og desuden 168, der kræver en database |
| Matchertests | 110 |
| Enhedstests af brugergrænsefladen | 300 |
| End-to-end-tests af brugergrænsefladen | 95 |
| Opgaver udført | 69 |
| Opgaver åbne | 328 |
