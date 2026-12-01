# Status

Byggstatus, granskningsstatus och projektsiffror.

En ögonblicksbild från 5 november 2026. Den aktuella versionen är den genererade [implementeringsstatusen](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/14-implementation-status.md), och [ändringsloggen](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/CHANGELOG.md) anger vad varje ändring inte gjorde eller verifierade.

## Sammanfattning

Projektet är en stomme. Det finns kod för posterna under ”Byggt” på [funktionssidan](@/funktioner/). Det mesta av den kliniska journalen är ännu inte byggt.

## Säkerhet och granskning

- Ingen klinisk säkerhetsansvarig är utsedd ännu, så **ingen risk har godkänts eller stängts**.
- Tabellerna för roller och behörigheter är ett första utkast och har inte granskats kliniskt.
- Ingen kliniker, jurist eller dataskyddsombud har granskat specifikationerna.
- Översättningar är maskinskrivna tills en talare har granskat dem.
- [Riskloggen](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/governance/clinical-safety/hazard-log.csv) är offentlig.

## Siffror

Räknat från källträdet. Testsiffrorna räknar skrivna tester, inte tester som går igenom i en viss körning.

| Uppgift | Värde |
|---|---|
| Tjänstens version | 0.1.0 |
| Matcharens version | 0.7.0 |
| Användargränssnittets version | 0.1.0 |
| Databasmigreringar | 26 |
| Routeregistreringar | 79 |
| Tjänstetester | 631, plus 168 som kräver en databas |
| Matchartester | 110 |
| Enhetstester för användargränssnittet | 300 |
| End-to-end-tester för användargränssnittet | 95 |
| Uppgifter klara | 69 |
| Uppgifter öppna | 328 |
