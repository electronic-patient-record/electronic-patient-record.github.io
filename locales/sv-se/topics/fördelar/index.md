# Fördelar

Avsedda fördelar efter användargrupp.

Det här är designmål, inte uppmätta resultat. Programvaran har inte använts kliniskt. Se [statussidan](@/status/) för vad som finns i dag.

## Patienter

### Åtkomstlogg

Designen omfattar en logg som visar vilka roller och organisationer som har öppnat en journal.

### Tillämpning av samtycke

Tjänsten kontrollerar samtycket vid varje läsning i stället för att förlita sig på användargränssnittet.

### Begäran om ändring

En patient kan begära en ändring. Den ursprungliga posten finns kvar bredvid.

## Kliniker

### Journal utifrån vårdförlopp

Journalen är ordnad efter vårdförlopp, så att utskrivning från ett team inte avslutar patientens vård.

### Nödåtkomst

Break-the-glass ger en behandlande kliniker fyra timmars läsåtkomst. Ett skäl krävs, och åtkomsten granskas efteråt.

### Synlighet för saknade uppgifter

Saknade uppgifter visas som okända, med ett skäl, och inte som ”ingen” eller ”normal”.

## Organisationer

### Licensiering och portabilitet

Fem öppna licenser finns att välja mellan. FHIR R4 används både som datamodell och som API.

### Publicerad risklogg

Riskloggen är offentlig. Bara en klinisk säkerhetsansvarig kan stänga en risk.

### Publicerad ändringshistorik

Varje post i den offentliga ändringsloggen anger vad som inte gjordes eller verifierades.

## Utvecklare

### Specifikationsdriven utveckling

En beteendeändring är en enda commit, som innehåller en ändring av specifikationen, en av koden och en av testerna.

### Inventeringstester

Automatiska tester misslyckas när en route, kolumn eller behörighet läggs till utan att vara redovisad.

### Teknikstack

Rust och loco.rs, PostgreSQL 18, SvelteKit och Svelte 5, Lily Design System.

## Internationell användning

Nationella regler finns i paket, inte i kärnan. Klinikergränssnittet har 10 språkinställningar, som är maskinskrivna tills talare har granskat dem.
