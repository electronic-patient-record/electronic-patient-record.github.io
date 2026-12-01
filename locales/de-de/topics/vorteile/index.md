# Vorteile

Beabsichtigte Vorteile nach Nutzergruppe.

Dies sind Entwurfsziele, keine gemessenen Ergebnisse. Die Software wurde klinisch nicht eingesetzt. Was heute vorhanden ist, steht auf der [Stand-Seite](@/stand/).

## Patientinnen und Patienten

### Zugriffsprotokoll

Der Entwurf sieht ein Protokoll vor, das zeigt, welche Rollen und Organisationen eine Akte geöffnet haben.

### Durchsetzung der Einwilligung

Der Dienst prüft die Einwilligung bei jedem Lesezugriff, statt sich auf die Benutzeroberfläche zu verlassen.

### Änderungsanträge

Eine Patientin oder ein Patient kann eine Änderung beantragen. Der ursprüngliche Eintrag bleibt daneben erhalten.

## Klinikerinnen und Kliniker

### Pfadbasierte Akte

Die Akte ist nach Behandlungspfad gegliedert, sodass die Entlassung aus einem Team die Versorgung der Patientin oder des Patienten nicht beendet.

### Notfallzugriff

„Break the Glass“ gibt behandelnden Klinikerinnen und Klinikern vier Stunden Lesezugriff. Eine Begründung ist erforderlich, und der Zugriff wird anschließend geprüft.

### Sichtbarkeit fehlender Daten

Fehlende Daten werden als unbekannt mit Begründung angezeigt, nicht als „keine“ oder „normal“.

## Organisationen

### Lizenzierung und Übertragbarkeit

Fünf offene Lizenzen stehen zur Wahl. FHIR R4 dient zugleich als Datenmodell und als API.

### Veröffentlichtes Gefährdungsprotokoll

Das Gefährdungsprotokoll ist öffentlich. Nur eine Beauftragte oder ein Beauftragter für klinische Sicherheit kann eine Gefährdung schließen.

### Veröffentlichter Änderungsverlauf

Jeder Eintrag im öffentlichen Änderungsprotokoll nennt, was nicht getan oder überprüft wurde.

## Entwickelnde

### Spezifikationsgetriebene Entwicklung

Eine Verhaltensänderung ist ein einziger Commit mit einer Änderung der Spezifikation, einer des Codes und einer der Tests.

### Zähltests

Automatisierte Tests schlagen fehl, wenn eine Route, eine Spalte oder eine Berechtigung hinzukommt, ohne erfasst zu sein.

### Technologie-Stack

Rust und loco.rs, PostgreSQL 18, SvelteKit und Svelte 5, Lily Design System.

## Internationale Nutzung

Nationale Regeln liegen in Paketen, nicht im Kern. Die Oberfläche für Klinikpersonal gibt es in 10 Sprachvarianten, die maschinell erstellt sind, bis Sprechende sie geprüft haben.
