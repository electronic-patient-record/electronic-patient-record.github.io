# InterSystems TrakCare

Ett sjukhusinformationssystem som används i många länder.

En anteckning byggd på offentliga källor, läst den 4 november 2026. Inget av detta har verifierats genom att använda produkten. Leverantörers påståenden är bara påståenden. Detta är ingen produktrecension, och ”hittades inte” betyder bara att de lästa källorna inte nämnde det.

## Vad det är

TrakCare tillverkas av InterSystems, ett privatägt företag med säte i Boston, och bygger på plattformen IRIS for Health. Leverantören säger att det används på mer än 600 sjukhus i 29 länder, vilket inte räknades oberoende. Offentliga belägg gäller Skottland, England, Irland, Australien och Asien.

## Vårdmiljöer

Akut vård och öppenvård är kärnan. Användning inom psykiatri rapporteras i Skottland och Irland. Närvård och primärvård hittades inte.

## Jämförelse

| Område | InterSystems TrakCare | Det här projektet i dag |
|---|---|---|
| Omfattning | Sjukhussystem, med tidsbokning, ordinationer och psykiatrisk administration | Stomme: identitet, samtycke, allergier, observationer, remisser, granskning |
| Interoperabilitet | FHIR, SMART on FHIR och NHS-profiler (leverantör) | FHIR R4- och R5-läsning för tre resurser; inkommande HL7 v2 ADT |
| Mobil och patientåtkomst | Påstående om ”mobile first” (leverantör) | Mobil layout och patientportal är inte byggda |

## Följder för det här projektet

De rapporterade svårigheterna vid driftsättningen gällde datakvalitet och rapportering av väntetider, så migreringsdata bör testas tidigt. Utrullningen board för board i Skottland är en modell för etappvis införande per miljö.

[Läs hela anteckningen med källor (på engelska)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/intersystems-trakcare/index.md) · [Alla jämförelser](@/jämför/)
