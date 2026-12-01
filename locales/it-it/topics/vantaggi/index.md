# Vantaggi

Vantaggi previsti, per gruppo di utenti.

Sono obiettivi di progetto, non risultati misurati. Il software non è stato usato in ambito clinico. Vedi la [pagina dello stato](@/stato/) per ciò che esiste oggi.

## Pazienti

### Registro degli accessi

Il progetto prevede un registro che mostra quali ruoli e organizzazioni hanno aperto una cartella.

### Applicazione del consenso

Il servizio verifica il consenso a ogni lettura, invece di affidarsi all’interfaccia utente.

### Richieste di rettifica

Un paziente può chiedere una modifica. La voce originale viene conservata accanto alla modifica.

## Clinici

### Cartella basata sui percorsi

La cartella è organizzata per percorso di cura, così la dimissione da un’équipe non chiude l’assistenza al paziente.

### Accesso di emergenza

Il «break the glass» dà a un clinico che ha in cura il paziente quattro ore di accesso in lettura. È richiesto un motivo e l’accesso viene esaminato in seguito.

### Visibilità dei dati mancanti

I dati mancanti sono mostrati come sconosciuti, con un motivo, e non come «nessuno» o «normale».

## Organizzazioni

### Licenze e portabilità

Sono disponibili cinque licenze aperte. FHIR R4 è usato sia come modello di dati sia come API.

### Registro dei rischi pubblicato

Il registro dei rischi è pubblico. Solo un responsabile della sicurezza clinica può chiudere un rischio.

### Cronologia delle modifiche pubblicata

Ogni voce del registro pubblico delle modifiche indica ciò che non è stato fatto o verificato.

## Sviluppatori

### Sviluppo guidato dalla specifica

Una modifica di comportamento è un solo commit, che contiene una modifica della specifica, una del codice e una dei test.

### Test di censimento

I test automatici falliscono quando si aggiunge una rotta, una colonna o un permesso senza averlo registrato.

### Stack tecnologico

Rust e loco.rs, PostgreSQL 18, SvelteKit e Svelte 5, Lily Design System.

## Uso internazionale

Le norme nazionali sono contenute in pacchetti, non nel nucleo. L’interfaccia per i clinici ha 10 impostazioni regionali, scritte a macchina finché non le rivedono dei madrelingua.
