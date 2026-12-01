# Elektronische Patientenakte als Open Source

Software für längsschnittliche Patientenakten, öffentlich unter offenen Lizenzen entwickelt.

Das Projekt entwickelt eine elektronische Patientenakte (EPA) mit veröffentlichter Spezifikation, Quellcode und klinischem Gefährdungsprotokoll. Zu den Entwurfsanforderungen gehören eine nur ergänzbare klinische Akte, die Protokollierung jedes Zugriffs und ein Patientenabgleich, der die Gründe jeder Entscheidung festhält. Der größte Teil der geplanten Funktionen ist noch nicht gebaut, und die Software ist für den klinischen Einsatz nicht geeignet.

## Entwurfsgrundsätze

### Nur ergänzbare klinische Akte

Eine Korrektur erzeugt eine neue Version. Das Original bleibt für berechtigte Lesende verfügbar.

### Nachvollziehbarer Patientenabgleich

Der Abgleich nennt seine Gründe feldweise. Fehlende Daten werden als fehlend festgehalten und nicht als Übereinstimmung gewertet.

### Audit jedes Zugriffs

Lese- und Schreibzugriffe werden protokolliert, mit Benutzer, Akte und Zweck. Das Audit-Protokoll ist per Hash verkettet, sodass Veränderungen erkennbar sind.

### Öffentliche Projektdokumentation

Code, Spezifikation, Recherche und Gefährdungsprotokoll sind öffentlich. Jeder Eintrag im Änderungsprotokoll nennt, was nicht getan oder überprüft wurde.

## Wie es weitergeht

### Überblick

Siehe die [Vorteile](@/vorteile/) und den [Vergleich](@/vergleich/) mit anderen Systemen.

### Bewertung

Die [Anleitung](@/anleitung/) führt einen Patientenabgleich mit Beispieldaten aus.

### Mitwirkung

Das Projekt sucht Klinikerinnen und Kliniker sowie eine Beauftragte oder einen Beauftragten für klinische Sicherheit. Siehe [Über uns](@/über-uns/).

## Aktueller Stand

Das Projekt ist ein Gerüst vor der Veröffentlichung. Einige Komponenten laufen und sind getestet, aber es gibt keine funktionierende klinische Akte, und die Software darf nicht für die Patientenversorgung verwendet werden. Die [Stand-Seite](@/stand/) listet auf, was gebaut ist und was nicht.
