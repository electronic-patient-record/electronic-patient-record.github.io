# Elektronisch patiëntendossier met open source

Software voor longitudinale patiëntendossiers, in het openbaar ontwikkeld onder open licenties.

Het project ontwikkelt een elektronisch patiëntendossier (EPD) met een gepubliceerde specificatie, broncode en een klinisch gevarenlogboek. Tot de ontwerpeisen horen een klinisch dossier waaraan alleen kan worden toegevoegd, audit van alle toegang en patiëntmatching die de redenen van elke beslissing vastlegt. Het meeste van de geplande functionaliteit is nog niet gebouwd, en de software is niet geschikt voor klinisch gebruik.

## Ontwerpprincipes

### Klinisch dossier waaraan alleen wordt toegevoegd

Een correctie maakt een nieuwe versie. Het origineel blijft beschikbaar voor bevoegde lezers.

### Verklaarbare patiëntmatching

De matcher geeft zijn redenen per veld. Ontbrekende gegevens worden als ontbrekend vastgelegd en niet als overeenkomst behandeld.

### Audit van alle toegang

Lezen en schrijven worden beide geaudit, met gebruiker, dossier en doel. Het auditspoor is met hashes geketend, zodat wijzigingen kunnen worden opgemerkt.

### Openbare projectdocumentatie

De code, de specificatie, het onderzoek en het gevarenlogboek zijn openbaar. Elk item in het wijzigingslogboek vermeldt wat niet is gedaan of geverifieerd.

## Waar u daarna heen kunt

### Overzicht

Zie de [voordelen](@/voordelen/) en de [vergelijking](@/vergelijken/) met andere systemen.

### Beoordeling

De [handleiding](@/handleiding/) voert een patiëntmatch uit op voorbeeldgegevens.

### Bijdragen

Het project heeft behoefte aan clinici en een Clinical Safety Officer. Zie [over](@/over/).

## Huidige status

Het project is een geraamte vóór de release. Sommige onderdelen draaien en hebben tests, maar er is geen werkend klinisch dossier, en de software mag niet worden gebruikt voor patiëntenzorg. De [statuspagina](@/status/) toont wat wel en niet is gebouwd.
