# État

État de la construction, état des relectures et chiffres du projet.

Un instantané du 5 novembre 2026. La version à jour est l’[état de l’implémentation](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/14-implementation-status.md) généré, et le [journal des modifications](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/CHANGELOG.md) indique ce que chaque modification n’a pas fait ou vérifié.

## Résumé

Le projet est un squelette. Du code existe pour les éléments sous « Réalisé » sur la [page des fonctionnalités](@/fonctionnalités/). L’essentiel du dossier clinique n’est pas encore réalisé.

## Sécurité et relecture

- Aucun responsable de la sécurité clinique n’est encore nommé, donc **aucun danger n’a été accepté ni clos**.
- Les tableaux de rôles et de permissions sont une première ébauche et n’ont fait l’objet d’aucune relecture clinique.
- Aucun clinicien, juriste ni délégué à la protection des données n’a relu les spécifications.
- Les traductions sont rédigées par machine jusqu’à ce qu’un locuteur les relise.
- Le [registre des dangers](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/governance/clinical-safety/hazard-log.csv) est public.

## Chiffres

Comptés à partir de l’arborescence des sources. Les chiffres de tests comptent les tests écrits, et non les tests réussis lors d’une exécution donnée.

| Fait | Valeur |
|---|---|
| Version du service | 0.1.0 |
| Version du module de rapprochement | 0.7.0 |
| Version de l’interface utilisateur | 0.1.0 |
| Migrations de base de données | 26 |
| Déclarations de routes | 79 |
| Tests du service | 631, plus 168 qui nécessitent une base de données |
| Tests du module de rapprochement | 110 |
| Tests unitaires de l’interface utilisateur | 300 |
| Tests de bout en bout de l’interface utilisateur | 95 |
| Tâches terminées | 69 |
| Tâches ouvertes | 328 |
