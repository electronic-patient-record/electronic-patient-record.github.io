# Funzionalità

Funzionalità realizzate finora e funzionalità progettate ma non realizzate.

Tutto ciò che è sotto «Realizzato» ha codice e test nel repository. Nulla di tutto ciò è stato sottoposto a revisione clinica o convalidato per l’assistenza.

## Realizzato

### Identità del paziente

Registrazione e ricerca, con controllo dei duplicati. Sono supportate sia l’unione sia la separazione.

### Abbinamento spiegabile

Un modulo di abbinamento in puro Rust, con motivi per ogni campo. Non collega mai automaticamente dei gemelli e rifiuta di collegare quando mancano elementi di prova.

### Controllo degli accessi

Ruoli, relazioni di cura, consenso, finalità d’uso e break-the-glass, decisi nel servizio.

### Audit concatenato con hash

Ogni lettura e scrittura, in una traccia protetta da trigger del database e verificabile tramite una rotta.

### Dati clinici iniziali

Allergie, osservazioni, foto dei pazienti e richieste di rettifica. I segni vitali mostrano quando ciascuno è stato misurato e quando è stato scritto. Inoltre un elenco dei problemi, gli impianti, i risultati degli esami con firma del clinico ed etichette di sicurezza che oscurano alcune voci.

### Segnalazioni di decesso

Un decesso è memorizzato come segnalazione con una fonte e un motivo, e solo una persona può confermarla o ritirarla. Finché una segnalazione è in vigore, trattiene gli eventi in uscita, e un decesso confermato interrompe l’accesso dei delegati e l’accesso del paziente stesso. Nessun clinico né persona in lutto ha rivisto questa funzione.

### Esigenze e adattamenti ragionevoli

Ciò di cui una persona ha bisogno per usare le cure, come un interprete, la stampa a caratteri grandi o l’accesso senza gradini, da un elenco fisso e con una data per ricontrollarlo. Compare nel banner, il personale lo registra, i pazienti vedono e correggono le proprie esigenze, ed è disponibile come FHIR Flag. Informa il personale e non cambia nulla da solo. Nessun clinico né persona con disabilità ha rivisto questa funzione.

### Invii a ciclo chiuso

Invii con liste di lavoro. Un invio senza risposta viene segnalato.

### Interoperabilità

Letture FHIR R4 e R5 per Patient, AllergyIntolerance e Observation. Un flusso ADT HL7 v2 in ingresso, con una coda di revisione per i messaggi rifiutati.

### Interfaccia per i clinici

SvelteKit con un backend per il frontend: il browser non conserva alcun token. 52 impostazioni regionali scritte a macchina.

## Progettato, non realizzato

Ognuno di questi elementi ha una specifica o una pagina di ricerca, e ancora nessun codice.

- La maggior parte della cartella clinica: incontri, ordini, note e prescrizione
- Percorsi di cura progettati e riprogettati dai clinici
- Profili di contesto per l’assistenza acuta, territoriale e di salute mentale, e viste per specialità
- Layout mobili per la cartella
- Un ambiente di formazione e un [livello di formazione](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/training-overlay/index.md)
- Importazione massiva ed esportazione massiva FHIR
- Backup e ripristino

Vedi la [ricerca](@/ricerca/) che ne sta alla base.
