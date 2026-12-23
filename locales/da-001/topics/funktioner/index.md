# Funktioner

Funktionalitet, der er bygget indtil videre, og funktionalitet, der er designet, men ikke bygget.

Alt under „Bygget” har kode og tests i kodelageret. Intet af det er blevet gennemgået klinisk eller valideret til behandling.

## Bygget

### Patientidentitet

Registrering og søgning, med kontrol for dubletter. Både sammenlægning og opdeling understøttes.

### Forklarlig matchning

En ren Rust-matcher med begrundelser for hvert felt. Den kobler aldrig tvillinger automatisk sammen og afviser, når der mangler dokumentation.

### Adgangskontrol

Roller, behandlingsrelationer, samtykke, anvendelsesformål og break-the-glass, afgjort i tjenesten.

### Hashkædet audit

Hver læsning og skrivning, i et spor beskyttet af databasetriggere og verificerbart via en route.

### Første kliniske data

Allergier, observationer, patientfotos og anmodninger om rettelse. Vitale tegn viser, hvornår hvert enkelt blev målt, og hvornår det blev skrevet ind. Desuden en problemliste, implantater, prøvesvar med klinikerens godkendelse og sikkerhedsmærker, der maskerer visse poster.

### Dødsmeldinger

Et dødsfald gemmes som en melding med en kilde og en begrundelse, og kun et menneske kan bekræfte eller trække den tilbage. Så længe en melding står, tilbageholder den udgående hændelser, og et bekræftet dødsfald stopper stedfortræderes adgang og patientens egen login. Ingen kliniker eller pårørende har gennemgået dette.

### Behov og rimelige tilpasninger

Hvad en person har brug for for at kunne bruge behandlingen, f.eks. en tolk, stor skrift eller niveaufri adgang, fra en fast liste og med en dato for ny kontrol. Det vises i banneret, personalet registrerer det, patienter ser og retter deres egne oplysninger, og det er tilgængeligt som FHIR Flag. Det informerer personalet og ændrer intet af sig selv. Ingen kliniker eller person med handicap har gennemgået dette.

### Henvisninger med lukket kredsløb

Henvisninger med arbejdslister. En henvisning uden svar markeres.

### Interoperabilitet

FHIR R4- og R5-læsning for Patient, AllergyIntolerance og Observation. Et indgående HL7 v2 ADT-feed, med en gennemgangskø for afviste meddelelser.

### Klinikergrænseflade

SvelteKit med en backend-for-frontend: browseren holder ingen token. 52 maskinskrevne sprogindstillinger.

## Designet, ikke bygget

Hvert af disse punkter har en specifikation eller en forskningsside og endnu ingen kode.

- Det meste af den kliniske journal: kontakter, ordinationer, notater og ordination af medicin
- Behandlingsforløb designet og redesignet af klinikere
- Miljøprofiler for akut behandling, nærsundhed og psykiatri samt specialevisninger
- Mobile layouts til journalen
- Et træningsmiljø og et [træningslag](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/training-overlay/index.md)
- Massimport og FHIR-masseksport
- Sikkerhedskopiering og gendannelse

Se [forskningen](@/forskning/) bag dem.
