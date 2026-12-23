# Functies

Tot nu toe gebouwde functionaliteit en functionaliteit die is ontworpen maar niet gebouwd.

Alles onder „Gebouwd” heeft code en tests in de repository. Niets daarvan is klinisch beoordeeld of gevalideerd voor zorg.

## Gebouwd

### Patiëntidentiteit

Registratie en zoeken, met controle op dubbele dossiers. Samenvoegen en weer splitsen worden beide ondersteund.

### Verklaarbare matching

Een zuivere Rust-matcher met redenen per veld. Hij koppelt tweelingen nooit automatisch en weigert wanneer bewijs ontbreekt.

### Toegangsbeheer

Rollen, zorgrelaties, toestemming, gebruiksdoel en break-the-glass, besloten in de service.

### Met hashes geketende audit

Elke leesactie en elke schrijfactie, in een spoor dat is beschermd door databasetriggers en via een route te verifiëren is.

### Eerste klinische gegevens

Allergieën, waarnemingen, patiëntfoto’s en verzoeken tot correctie. Vitale functies tonen wanneer elk is gemeten en wanneer het is vastgelegd. Ook een probleemlijst, implantaten, uitslagen met aftekening door een zorgverlener, en beveiligingslabels die sommige vermeldingen maskeren.

### Meldingen van overlijden

Een overlijden wordt opgeslagen als een melding met een bron en een reden, en alleen een mens kan die bevestigen of intrekken. Zolang een melding bestaat, houdt ze uitgaande gebeurtenissen vast, en een bevestigd overlijden stopt de toegang van vertegenwoordigers en de eigen login van de patiënt. Geen clinicus of nabestaande heeft dit beoordeeld.

### Behoeften en redelijke aanpassingen

Wat iemand nodig heeft om zorg te kunnen gebruiken, zoals een tolk, grote letters of drempelloze toegang, uit een vaste lijst en met een datum om het opnieuw te controleren. Het verschijnt in de banner, medewerkers leggen het vast, patiënten zien en corrigeren hun eigen gegevens, en het is beschikbaar als FHIR Flag. Het informeert medewerkers en verandert zelf niets. Geen clinicus of persoon met een beperking heeft dit beoordeeld.

### Verwijzingen met gesloten lus

Verwijzingen met werklijsten. Een verwijzing zonder antwoord wordt gemarkeerd.

### Interoperabiliteit

FHIR R4- en R5-leestoegang voor Patient, AllergyIntolerance en Observation. Een inkomende HL7 v2 ADT-feed, met een beoordelingswachtrij voor geweigerde berichten.

### Interface voor clinici

SvelteKit met een backend-for-frontend: de browser bewaart geen token. 52 door een machine geschreven landinstellingen.

## Ontworpen, niet gebouwd

Voor elk van deze onderdelen is er een specificatie of onderzoekspagina, en nog geen code.

- Het grootste deel van het klinisch dossier: contacten, opdrachten, notities en voorschrijven
- Zorgpaden die door clinici worden ontworpen en herontworpen
- Settingprofielen voor acute, wijk- en geestelijke gezondheidszorg, en specialismeweergaven
- Mobiele indelingen voor het dossier
- Een trainingsomgeving en een [trainingslaag](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/training-overlay/index.md)
- Bulkimport en FHIR-bulkexport
- Back-up en herstel

Zie het [onderzoek](@/onderzoek/) erachter.
