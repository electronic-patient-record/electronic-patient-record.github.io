# TPP SystmOne

Ett centralt hostat engelskt kliniskt system, starkt inom allmänläkarvård.

En anteckning byggd på offentliga källor, läst den 4 november 2026. Inget av detta har verifierats genom att använda produkten. Leverantörers påståenden är bara påståenden. Detta är ingen produktrecension, och ”hittades inte” betyder bara att de lästa källorna inte nämnde det.

## Vad det är

SystmOne tillverkas av The Phoenix Partnership (TPP) i Leeds. Det är modulärt och centralt hostat, med moduler för allmänläkarvård, närvård, barnhälsa, psykiatri, sjukhus och fängelser. Antalet allmänläkarmottagningar varierar mellan källor.

## Vårdmiljöer

Primärvård är kärnmarknaden. Modulerna för närvård och psykiatri används. Omfattningen av införandet i akutvård hittades inte.

## Jämförelse

| Område | TPP SystmOne | Det här projektet i dag |
|---|---|---|
| Omfattning | Modulär journal över vårdmiljöer, centralt hostad | Stomme: identitet, samtycke, allergier, observationer, remisser, granskning |
| Interoperabilitet | API per applikation; delning per organisation, med en registrerad grund | FHIR R4- och R5-läsning för tre resurser; inkommande HL7 v2 ADT |
| Mobil och patientåtkomst | Pekskärmsoptimerad mobil, med och utan uppkoppling (leverantör, odaterat) | Mobil layout och patientportal är inte byggda |

## Följder för det här projektet

Dokumenterade fel 2018 visar att en registrerad preferens bör testas från början till slut. Delning skulle kunna modelleras som två uttryckliga riktningar, var och en med en registrerad grund, och rättslig status inom psykiatrin som en post och inte som en flagga.

[Läs hela anteckningen med källor (på engelska)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/tpp-system-one/index.md) · [Alla jämförelser](@/jämför/)
