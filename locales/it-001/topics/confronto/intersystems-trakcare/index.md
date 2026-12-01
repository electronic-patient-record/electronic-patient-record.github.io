# InterSystems TrakCare

Un sistema informativo ospedaliero usato in molti paesi.

Nota basata su fonti pubbliche, letta il 4 novembre 2026. Nulla di quanto segue è stato verificato usando il prodotto. Le dichiarazioni dei fornitori sono solo dichiarazioni. Questa non è una recensione di prodotto, e «non trovato» significa soltanto che le fonti lette non lo indicavano.

## Che cos’è

TrakCare è prodotto da InterSystems, un’azienda privata con sede a Boston, ed è costruito sulla sua piattaforma IRIS for Health. Il fornitore dichiara che è usato in più di 600 ospedali in 29 paesi, cosa che non è stata contata in modo indipendente. Le prove pubbliche riguardano Scozia, Inghilterra, Irlanda, Australia e Asia.

## Contesti di cura

L’assistenza acuta e ambulatoriale è il suo nucleo. Un uso in salute mentale è segnalato in Scozia e in Irlanda. Assistenza territoriale e cure primarie non sono state trovate.

## Confronto

| Area | InterSystems TrakCare | Questo progetto oggi |
|---|---|---|
| Ambito | Sistema ospedaliero, con programmazione, ordini e amministrazione della salute mentale | Struttura di base: identità, consenso, allergie, osservazioni, invii, audit |
| Interoperabilità | FHIR, SMART on FHIR e profili NHS (fornitore) | Letture FHIR R4 e R5 per tre risorse; ADT HL7 v2 in ingresso |
| Mobile e accesso del paziente | Dichiarazione «mobile-first» (fornitore) | Layout mobile e portale del paziente non realizzati |

## Implicazioni per questo progetto

Le difficoltà segnalate all’avvio si sono concentrate sulla qualità dei dati e sui report dei tempi di attesa, quindi i dati di migrazione dovrebbero essere testati presto. L’introduzione board per board in Scozia è un modello per un’adozione graduale per contesto.

[Leggi la nota completa, con le fonti (in inglese)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/intersystems-trakcare/index.md) · [Tutti i confronti](@/confronto/)
