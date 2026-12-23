# Funktioner

Funktionalitet som byggts hittills, och funktionalitet som är utformad men inte byggd.

Allt under ”Byggt” har kod och tester i kodförvaret. Inget av det har granskats kliniskt eller validerats för vård.

## Byggt

### Patientidentitet

Registrering och sökning, med kontroll av dubbletter. Både sammanslagning och uppdelning stöds.

### Förklarbar matchning

En ren Rust-matchare med skäl för varje fält. Den kopplar aldrig ihop tvillingar automatiskt och vägrar när underlag saknas.

### Åtkomstkontroll

Roller, vårdrelationer, samtycke, användningsändamål och break-the-glass, avgjort i tjänsten.

### Hashkedjad granskning

All läsning och skrivning, i ett spår som skyddas av databastriggrar och kan verifieras via en route.

### Första kliniska data

Allergier, observationer, patientfoton och begäran om ändring. Vitalparametrar visar när var och en mättes och när den skrevs in. Även en problemlista, implantat, provsvar med klinikerns signering och säkerhetsetiketter som maskerar vissa poster.

### Dödsmeddelanden

Ett dödsfall lagras som ett meddelande med källa och skäl, och bara en människa kan bekräfta eller dra tillbaka det. Så länge ett meddelande gäller håller det kvar utgående händelser, och ett bekräftat dödsfall stoppar ombudets åtkomst och patientens egen inloggning. Ingen kliniker eller sörjande har granskat detta.

### Behov och rimliga anpassningar

Vad en person behöver för att kunna använda vården, till exempel tolk, storstil eller trösklösa ingångar, från en fast lista och med ett datum för ny kontroll. Det visas i bannern, personalen registrerar det, patienter ser och rättar sina egna uppgifter, och det finns som FHIR Flag. Det informerar personalen och ändrar ingenting av sig självt. Ingen kliniker eller person med funktionsnedsättning har granskat detta.

### Remisser med sluten loop

Remisser med arbetslistor. En remiss utan svar flaggas.

### Interoperabilitet

FHIR R4- och R5-läsning för Patient, AllergyIntolerance och Observation. Ett inkommande HL7 v2 ADT-flöde, med en granskningskö för avvisade meddelanden.

### Klinikergränssnitt

SvelteKit med en backend-for-frontend: webbläsaren håller ingen token. 52 maskinskrivna språkinställningar.

## Utformat, inte byggt

Var och en av dessa har en specifikation eller en forskningssida, och ännu ingen kod.

- Det mesta av den kliniska journalen: kontakter, ordinationer, anteckningar och förskrivning
- Vårdförlopp som utformas och omformas av kliniker
- Miljöprofiler för akut vård, närvård och psykiatri, och specialitetsvyer
- Mobila layouter för journalen
- En utbildningsmiljö och ett [utbildningsskikt](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/training-overlay/index.md)
- Massimport och FHIR-massexport
- Säkerhetskopiering och återställning

Se [forskningen](@/forskning/) bakom dem.
