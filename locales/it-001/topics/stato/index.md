# Stato

Stato della compilazione, stato delle revisioni e cifre del progetto.

Un’istantanea del 5 novembre 2026. La versione aggiornata è lo [stato di implementazione](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/14-implementation-status.md) generato, e il [registro delle modifiche](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/CHANGELOG.md) indica ciò che ogni modifica non ha fatto o verificato.

## Riepilogo

Il progetto è una struttura di base. Esiste codice per le voci sotto «Realizzato» nella [pagina delle funzionalità](@/funzionalità/). La maggior parte della cartella clinica non è ancora realizzata.

## Sicurezza e revisione

- Non è ancora nominato alcun responsabile della sicurezza clinica, quindi **nessun rischio è stato accettato o chiuso**.
- Le tabelle di ruoli e permessi sono una prima bozza e non hanno avuto revisione clinica.
- Nessun clinico, giurista o responsabile della protezione dei dati ha rivisto le specifiche.
- Le traduzioni sono scritte a macchina finché un madrelingua non le rivede.
- Il [registro dei rischi](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/governance/clinical-safety/hazard-log.csv) è pubblico.

## Cifre

Contate dall’albero dei sorgenti. Le cifre dei test contano i test scritti, non i test superati in una data esecuzione.

| Dato | Valore |
|---|---|
| Versione del servizio | 0.1.0 |
| Versione del modulo di abbinamento | 0.7.0 |
| Versione dell’interfaccia utente | 0.1.0 |
| Migrazioni del database | 26 |
| Registrazioni di rotte | 79 |
| Test del servizio | 631, più 168 che richiedono un database |
| Test del modulo di abbinamento | 110 |
| Test unitari dell’interfaccia utente | 300 |
| Test end-to-end dell’interfaccia utente | 95 |
| Attività completate | 69 |
| Attività aperte | 328 |
