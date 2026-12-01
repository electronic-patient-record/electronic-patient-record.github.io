# Fordele

Tilsigtede fordele fordelt på brugergruppe.

Dette er designmål, ikke målte resultater. Softwaren er ikke blevet brugt klinisk. Se [statussiden](@/status/) for, hvad der findes i dag.

## Patienter

### Adgangslog

Designet omfatter en log, der viser, hvilke roller og organisationer der har åbnet en journal.

### Håndhævelse af samtykke

Tjenesten kontrollerer samtykke ved hver læsning i stedet for at stole på brugergrænsefladen.

### Anmodninger om rettelse

En patient kan anmode om en ændring. Den oprindelige post bevares ved siden af.

## Klinikere

### Journal baseret på forløb

Journalen er organiseret efter behandlingsforløb, så udskrivning fra ét team ikke afslutter patientens behandling.

### Nødadgang

Break-the-glass giver en behandlende kliniker fire timers læseadgang. Der kræves en begrundelse, og adgangen gennemgås bagefter.

### Synlighed af manglende data

Manglende data vises som ukendte, med en begrundelse, og ikke som „ingen” eller „normal”.

## Organisationer

### Licensering og portabilitet

Fem åbne licenser er tilgængelige. FHIR R4 bruges både som datamodel og som API.

### Offentliggjort risikolog

Risikologgen er offentlig. Kun en klinisk sikkerhedsansvarlig kan lukke en risiko.

### Offentliggjort ændringshistorik

Hver post i den offentlige ændringslog angiver, hvad der ikke blev gjort eller verificeret.

## Udviklere

### Specifikationsstyret udvikling

En adfærdsændring er ét enkelt commit, der indeholder en ændring af specifikationen, en af koden og en af testene.

### Optællingstests

Automatiske tests fejler, når en route, kolonne eller tilladelse tilføjes uden at være gjort rede for.

### Teknologistak

Rust og loco.rs, PostgreSQL 18, SvelteKit og Svelte 5, Lily Design System.

## International brug

Nationale regler ligger i pakker, ikke i kernen. Klinikergrænsefladen har 10 sprogindstillinger, som er maskinskrevne, indtil talere har gennemgået dem.
