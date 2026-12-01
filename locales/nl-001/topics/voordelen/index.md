# Voordelen

Beoogde voordelen per gebruikersgroep.

Dit zijn ontwerpdoelen, geen gemeten resultaten. De software is niet klinisch gebruikt. Zie de [statuspagina](@/status/) voor wat er vandaag is.

## Patiënten

### Toegangslogboek

Het ontwerp bevat een logboek dat laat zien welke rollen en organisaties een dossier hebben geopend.

### Afdwingen van toestemming

De service controleert de toestemming bij elke leesactie, in plaats van op de gebruikersinterface te vertrouwen.

### Verzoeken tot correctie

Een patiënt kan om een wijziging vragen. Het oorspronkelijke item blijft ernaast bewaard.

## Clinici

### Dossier op basis van zorgpaden

Het dossier is georganiseerd per zorgpad, zodat ontslag uit één team de zorg voor de patiënt niet afsluit.

### Noodtoegang

Break-the-glass geeft een behandelend clinicus vier uur leestoegang. Er is een reden nodig, en de toegang wordt achteraf beoordeeld.

### Zichtbaarheid van ontbrekende gegevens

Ontbrekende gegevens worden getoond als onbekend, met een reden, en niet als „geen” of „normaal”.

## Organisaties

### Licenties en overdraagbaarheid

Vijf open licenties zijn beschikbaar. FHIR R4 wordt gebruikt als zowel datamodel als API.

### Gepubliceerd gevarenlogboek

Het gevarenlogboek is openbaar. Alleen een Clinical Safety Officer kan een gevaar sluiten.

### Gepubliceerde wijzigingsgeschiedenis

Elk item in het openbare wijzigingslogboek vermeldt wat niet is gedaan of geverifieerd.

## Ontwikkelaars

### Ontwikkeling op basis van de specificatie

Een gedragswijziging is één commit, met een wijziging van de specificatie, een van de code en een van de tests.

### Telltests

Geautomatiseerde tests mislukken wanneer een route, kolom of machtiging wordt toegevoegd zonder te zijn verantwoord.

### Technologiestack

Rust en loco.rs, PostgreSQL 18, SvelteKit en Svelte 5, Lily Design System.

## Internationaal gebruik

Nationale regels staan in pakketten, niet in de kern. De interface voor clinici heeft 10 landinstellingen, die door een machine zijn geschreven totdat sprekers ze hebben nagekeken.
