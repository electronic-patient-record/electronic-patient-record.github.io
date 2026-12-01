# Elektronisk patientjournal med åben kildekode

Software til longitudinelle patientjournaler, udviklet offentligt under åbne licenser.

Projektet udvikler en elektronisk patientjournal (EPJ) med en offentliggjort specifikation, kildekode og en klinisk risikolog. Designkravene omfatter en klinisk journal, hvor der kun kan tilføjes, audit af al adgang og patientmatchning, der registrerer begrundelsen for hver afgørelse. Det meste af den planlagte funktionalitet er endnu ikke bygget, og softwaren er ikke egnet til klinisk brug.

## Designprincipper

### Klinisk journal, hvor der kun kan tilføjes

En rettelse opretter en ny version. Originalen forbliver tilgængelig for autoriserede læsere.

### Forklarlig patientmatchning

Matcheren angiver sine begrundelser felt for felt. Manglende data registreres som manglende og regnes ikke som overensstemmelse.

### Audit af al adgang

Både læsning og skrivning auditeres, med bruger, journal og formål. Auditsporet er kædet med hashværdier, så ændringer kan opdages.

### Offentlig projektdokumentation

Koden, specifikationen, forskningen og risikologgen er offentlige. Hver post i ændringsloggen angiver, hvad der ikke blev gjort eller verificeret.

## Hvor du kan gå hen næste gang

### Overblik

Se [fordelene](@/fordele/) og [sammenligningen](@/sammenlign/) med andre systemer.

### Evaluering

[Vejledningen](@/vejledning/) kører en patientmatchning på eksempeldata.

### Bidrag

Projektet har brug for klinikere og en klinisk sikkerhedsansvarlig. Se [om](@/om/).

## Nuværende status

Projektet er et skelet før udgivelse. Nogle komponenter kører og har tests, men der er ingen fungerende klinisk journal, og softwaren må ikke bruges til patientbehandling. [Statussiden](@/status/) viser, hvad der er og ikke er bygget.
