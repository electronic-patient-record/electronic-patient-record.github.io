# Cartella clinica elettronica open source

Software per cartelle cliniche longitudinali dei pazienti, sviluppato in pubblico con licenze aperte.

Il progetto sviluppa una cartella clinica elettronica (CCE) con una specifica pubblicata, il codice sorgente e un registro dei rischi clinici. I requisiti di progetto comprendono una cartella clinica in sola aggiunta, l’audit di ogni accesso e un abbinamento dei pazienti che registra i motivi di ogni decisione. La maggior parte delle funzionalità previste non è ancora realizzata e il software non è adatto all’uso clinico.

## Principi di progetto

### Cartella clinica in sola aggiunta

Una correzione crea una nuova versione. L’originale resta disponibile ai lettori autorizzati.

### Abbinamento dei pazienti spiegabile

Il modulo di abbinamento riferisce i propri motivi campo per campo. I dati mancanti sono registrati come mancanti e non sono trattati come corrispondenza.

### Audit di ogni accesso

Letture e scritture sono entrambe sottoposte ad audit, con utente, cartella e finalità. La traccia di audit è concatenata con hash, così che ogni alterazione possa essere rilevata.

### Documentazione pubblica del progetto

Codice, specifica, ricerca e registro dei rischi sono pubblici. Ogni voce del registro delle modifiche indica ciò che non è stato fatto o verificato.

## Dove andare dopo

### Panoramica

Vedi i [vantaggi](@/vantaggi/) e il [confronto](@/confronto/) con altri sistemi.

### Valutazione

La [guida](@/guida/) esegue un abbinamento di pazienti su dati di esempio.

### Contributo

Il progetto cerca clinici e un responsabile della sicurezza clinica. Vedi [informazioni](@/informazioni/).

## Stato attuale

Il progetto è una struttura di base in pre-rilascio. Alcuni componenti funzionano e hanno test, ma non esiste una cartella clinica operativa e il software non deve essere usato per l’assistenza ai pazienti. La [pagina dello stato](@/stato/) elenca ciò che è realizzato e ciò che non lo è.
