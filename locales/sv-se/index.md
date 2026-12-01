# Elektronisk patientjournal med öppen källkod

Programvara för longitudinella patientjournaler, utvecklad offentligt under öppna licenser.

Projektet utvecklar en elektronisk patientjournal (EPJ) med en publicerad specifikation, källkod och en klinisk risklogg. Kraven på utformningen omfattar en klinisk journal där det bara går att lägga till, granskning av all åtkomst och patientmatchning som registrerar skälen till varje beslut. Det mesta av den planerade funktionaliteten är ännu inte byggt, och programvaran är inte lämplig för klinisk användning.

## Designprinciper

### Klinisk journal där det bara går att lägga till

En rättelse skapar en ny version. Originalet förblir tillgängligt för behöriga läsare.

### Förklarbar patientmatchning

Matchningen redovisar sina skäl fält för fält. Saknade uppgifter registreras som saknade och räknas inte som överensstämmelse.

### Granskning av all åtkomst

Både läsning och skrivning granskas, med användare, journal och ändamål. Granskningsspåret är kedjat med hashvärden så att ändringar kan upptäckas.

### Offentlig projektdokumentation

Koden, specifikationen, forskningen och riskloggen är offentliga. Varje post i ändringsloggen anger vad som inte gjordes eller verifierades.

## Vart du går härnäst

### Översikt

Se [fördelarna](@/fördelar/) och [jämförelsen](@/jämför/) med andra system.

### Utvärdering

[Handledningen](@/handledning/) kör en patientmatchning på exempeldata.

### Bidrag

Projektet behöver kliniker och en klinisk säkerhetsansvarig. Se [om](@/om/).

## Nuvarande status

Projektet är en stomme före lansering. Vissa delar fungerar och har tester, men det finns ingen fungerande klinisk journal, och programvaran får inte användas i patientvård. [Statussidan](@/status/) visar vad som är och inte är byggt.
