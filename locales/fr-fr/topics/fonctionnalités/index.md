# Fonctionnalités

Les fonctionnalités réalisées à ce jour, et celles conçues mais non réalisées.

Tout ce qui figure sous « Réalisé » a du code et des tests dans le dépôt. Rien de cela n’a fait l’objet d’une relecture clinique ni d’une validation pour les soins.

## Réalisé

### Identité du patient

Enregistrement et recherche, avec contrôle des doublons. La fusion et son annulation sont toutes deux prises en charge.

### Rapprochement explicable

Un module de rapprochement en Rust pur, avec des raisons pour chaque champ. Il ne rapproche jamais automatiquement des jumeaux et refuse de conclure quand les éléments manquent.

### Contrôle d’accès

Rôles, relations de soins, consentement, finalité d’utilisation et bris de glace, décidés dans le service.

### Audit chaîné par empreintes

Chaque lecture et chaque écriture, dans une piste protégée par des déclencheurs de base de données et vérifiable par une route.

### Premières données cliniques

Allergies, observations, photos de patients et demandes de rectification. Les constantes vitales indiquent quand chacune a été mesurée et quand elle a été saisie. Également une liste de problèmes, les implants, les résultats d’examens avec validation par un clinicien, et des étiquettes de sécurité qui masquent certaines entrées.

### Signalements de décès

Un décès est enregistré comme un signalement avec une source et un motif, et seule une personne peut le confirmer ou le retirer. Tant qu’un signalement est en vigueur, il retient les événements sortants, et un décès confirmé interrompt l’accès des mandataires et la connexion du patient lui-même. Aucun clinicien ni aucune personne endeuillée n’a relu cette fonction.

### Besoins et aménagements raisonnables

Ce dont une personne a besoin pour utiliser les soins, comme un interprète, des documents en gros caractères ou un accès de plain-pied, choisi dans une liste fixe avec une date de nouvelle vérification. Cela apparaît dans le bandeau, le personnel les consigne, les patients voient et corrigent les leurs, et c’est disponible sous forme de FHIR Flag. Cela informe le personnel et ne change rien par lui-même. Aucun clinicien ni aucune personne en situation de handicap n’a relu cette fonction.

### Adressages en boucle fermée

Des adressages avec listes de travail. Un adressage sans réponse est signalé.

### Interopérabilité

Lectures FHIR R4 et R5 pour Patient, AllergyIntolerance et Observation. Un flux ADT HL7 v2 entrant, avec une file d’examen pour les messages refusés.

### Interface pour cliniciens

SvelteKit avec un backend pour le frontend : le navigateur ne détient aucun jeton. 52 paramètres régionaux rédigés par machine.

## Conçu, non réalisé

Chacun de ces éléments a une spécification ou une page de recherche, et pas encore de code.

- L’essentiel du dossier clinique : rencontres, prescriptions, notes et prescription de médicaments
- Des parcours de soins conçus et remaniés par des cliniciens
- Des profils de cadre pour les soins aigus, communautaires et de santé mentale, et des vues par spécialité
- Des mises en page mobiles pour le dossier
- Un environnement de formation et une [surcouche de formation](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/training-overlay/index.md)
- L’import en masse et l’export en masse FHIR
- La sauvegarde et la restauration

Voir la [recherche](@/recherche/) sur laquelle elles s’appuient.
