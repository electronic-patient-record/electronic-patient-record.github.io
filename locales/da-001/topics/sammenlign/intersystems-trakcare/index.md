# InterSystems TrakCare

Et hospitalsinformationssystem, der bruges i mange lande.

En note baseret på offentlige kilder, læst den 4. november 2026. Intet af dette er blevet verificeret ved at bruge produktet. Leverandørers påstande er kun påstande. Dette er ikke en produktanmeldelse, og „ikke fundet” betyder blot, at de læste kilder ikke nævnte det.

## Hvad det er

TrakCare laves af InterSystems, en privatejet virksomhed med hovedsæde i Boston, og bygger på platformen IRIS for Health. Leverandøren siger, at det bruges på mere end 600 hospitaler i 29 lande, hvilket ikke blev talt uafhængigt. Offentlig dokumentation omfatter Skotland, England, Irland, Australien og Asien.

## Behandlingsmiljøer

Akut og ambulant behandling er kernen. Brug i psykiatrien rapporteres i Skotland og Irland. Nærsundhed og almen praksis blev ikke fundet.

## Sammenligning

| Område | InterSystems TrakCare | Dette projekt i dag |
|---|---|---|
| Omfang | Hospitalssystem med planlægning, ordinationer og psykiatrisk administration | Skelet: identitet, samtykke, allergier, observationer, henvisninger, audit |
| Interoperabilitet | FHIR, SMART on FHIR og NHS-profiler (leverandør) | FHIR R4- og R5-læsning for tre ressourcer; indgående HL7 v2 ADT |
| Mobil og patientadgang | Påstand om „mobile first” (leverandør) | Mobilt layout og patientportal er ikke bygget |

## Konsekvenser for dette projekt

De rapporterede vanskeligheder ved ibrugtagningen drejede sig om datakvalitet og rapportering af ventetider, så migreringsdata bør testes tidligt. Udrulningen board for board i Skotland er en model for trinvis indførelse efter miljø.

[Læs hele noten med kilder (på engelsk)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/intersystems-trakcare/index.md) · [Alle sammenligninger](@/sammenlign/)
