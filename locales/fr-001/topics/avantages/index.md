# Avantages

Avantages visés, par groupe d’utilisateurs.

Ce sont des objectifs de conception, non des résultats mesurés. Le logiciel n’a pas été utilisé en clinique. Voir la [page d’état](@/état/) pour ce qui existe aujourd’hui.

## Patients

### Journal des accès

La conception comprend un journal indiquant quels rôles et quelles organisations ont ouvert un dossier.

### Application du consentement

Le service vérifie le consentement à chaque lecture, au lieu de s’en remettre à l’interface utilisateur.

### Demandes de rectification

Un patient peut demander une modification. L’entrée d’origine est conservée à côté.

## Cliniciens

### Dossier organisé par parcours

Le dossier est organisé par parcours de soins, de sorte que la sortie d’une équipe ne clôt pas la prise en charge du patient.

### Accès d’urgence

Le « bris de glace » donne à un clinicien qui soigne le patient quatre heures d’accès en lecture. Un motif est exigé et l’accès est examiné ensuite.

### Visibilité des données manquantes

Une donnée manquante est affichée comme inconnue, avec un motif, et non comme « aucune » ou « normale ».

## Organisations

### Licences et portabilité

Cinq licences ouvertes sont proposées. FHIR R4 sert à la fois de modèle de données et d’API.

### Registre des dangers publié

Le registre des dangers est public. Seul un responsable de la sécurité clinique peut clore un danger.

### Historique des modifications publié

Chaque entrée du journal public des modifications indique ce qui n’a pas été fait ou vérifié.

## Développeurs

### Développement piloté par la spécification

Une modification de comportement est un seul commit, contenant une modification de la spécification, une du code et une des tests.

### Tests de recensement

Les tests automatisés échouent lorsqu’une route, une colonne ou une permission est ajoutée sans être comptabilisée.

### Pile technologique

Rust et loco.rs, PostgreSQL 18, SvelteKit et Svelte 5, Lily Design System.

## Usage international

Les règles nationales sont conservées dans des paquets, et non dans le noyau. L’interface pour cliniciens existe dans 10 paramètres régionaux, rédigés par machine jusqu’à leur relecture par des locuteurs.
