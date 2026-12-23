# Funktionen

Bisher gebaute Funktionen sowie Funktionen, die entworfen, aber nicht gebaut sind.

Alles unter „Gebaut“ hat Code und Tests im Repository. Nichts davon wurde klinisch begutachtet oder für die Versorgung validiert.

## Gebaut

### Patientenidentität

Erfassung und Suche mit Dublettenprüfung. Zusammenführen und Wiederauftrennen werden beide unterstützt.

### Nachvollziehbarer Abgleich

Ein reiner Rust-Abgleich mit Begründungen für jedes Feld. Er verknüpft Zwillinge nie automatisch und verweigert die Verknüpfung, wenn Belege fehlen.

### Zugriffssteuerung

Rollen, Behandlungsbeziehungen, Einwilligung, Verwendungszweck und Break-the-Glass, im Dienst entschieden.

### Per Hash verkettetes Audit

Jeder Lese- und Schreibzugriff in einem Protokoll, das durch Datenbank-Trigger geschützt und über eine Route überprüfbar ist.

### Erste klinische Daten

Allergien, Beobachtungen, Patientenfotos und Änderungsanträge. Vitalzeichen zeigen, wann jedes gemessen und wann es eingetragen wurde. Dazu eine Problemliste, Implantate, Befunde mit Abzeichnung und Sicherheitskennzeichnungen, die einige Einträge maskieren.

### Todesmeldungen

Ein Todesfall wird als Meldung mit Quelle und Begründung gespeichert, und nur ein Mensch kann sie bestätigen oder zurückziehen. Solange eine Meldung besteht, hält sie ausgehende Ereignisse zurück, und ein bestätigter Todesfall beendet den Zugriff von Stellvertretern und die eigene Anmeldung der Patientin oder des Patienten. Weder Klinikpersonal noch Hinterbliebene haben dies geprüft.

### Bedarfe und angemessene Vorkehrungen

Was ein Mensch braucht, um die Versorgung nutzen zu können, etwa eine Dolmetscherin oder einen Dolmetscher, Großdruck oder stufenlosen Zugang, aus einer festen Liste und mit einem Datum für die nächste Überprüfung. Es erscheint im Banner, das Personal erfasst es, Patientinnen und Patienten sehen und korrigieren ihre eigenen Angaben, und es steht als FHIR Flag bereit. Es informiert das Personal und ändert von sich aus nichts. Weder Klinikpersonal noch Menschen mit Behinderung haben dies geprüft.

### Überweisungen im geschlossenen Kreislauf

Überweisungen mit Arbeitslisten. Eine Überweisung ohne Antwort wird markiert.

### Interoperabilität

FHIR-R4- und R5-Lesezugriffe für Patient, AllergyIntolerance und Observation. Ein eingehender HL7-v2-ADT-Feed mit einer Prüfwarteschlange für abgelehnte Nachrichten.

### Oberfläche für Klinikpersonal

SvelteKit mit einem Backend-for-Frontend: Der Browser hält kein Token. 52 maschinell erstellte Sprachvarianten.

## Entworfen, nicht gebaut

Für jeden dieser Punkte gibt es eine Spezifikation oder eine Recherche-Seite, aber noch keinen Code.

- Der größte Teil der klinischen Akte: Kontakte, Anordnungen, Notizen und Verordnung
- Behandlungspfade, die von Klinikpersonal entworfen und überarbeitet werden
- Einrichtungsprofile für Akut-, Gemeinde- und psychiatrische Versorgung sowie Fachansichten
- Mobile Layouts für die Akte
- Eine Schulungsumgebung und eine [Schulungsebene](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/training-overlay/index.md)
- Massenimport und FHIR-Massenexport
- Sicherung und Wiederherstellung

Siehe die [Recherche](@/recherche/) dahinter.
