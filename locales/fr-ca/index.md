# Dossier patient électronique open source

Un logiciel de dossiers patient longitudinaux, développé publiquement sous licences ouvertes.

Le projet développe un dossier patient électronique (DPE) avec une spécification publiée, un code source et un registre des dangers cliniques. Les exigences de conception comprennent un dossier clinique en ajout seul, l’audit de tous les accès et un rapprochement des patients qui consigne les raisons de chaque décision. La plupart des fonctionnalités prévues ne sont pas encore réalisées, et le logiciel ne convient pas à un usage clinique.

## Principes de conception

### Dossier clinique en ajout seul

Une correction crée une nouvelle version. L’original reste disponible pour les lecteurs autorisés.

### Rapprochement des patients explicable

Le module de rapprochement indique ses raisons champ par champ. Une donnée manquante est consignée comme manquante et n’est pas traitée comme une concordance.

### Audit de tous les accès

Les lectures et les écritures sont auditées, avec l’utilisateur, le dossier et la finalité. La piste d’audit est chaînée par empreintes pour que toute altération puisse être détectée.

### Documentation publique du projet

Le code, la spécification, la recherche et le registre des dangers sont publics. Chaque entrée du journal des modifications indique ce qui n’a pas été fait ou vérifié.

## Pour aller plus loin

### Vue d’ensemble

Consultez les [avantages](@/avantages/) et la [comparaison](@/comparer/) avec d’autres systèmes.

### Évaluation

Le [tutoriel](@/tutoriel/) exécute un rapprochement de patients sur des données d’exemple.

### Contribution

Le projet a besoin de cliniciens et d’un responsable de la sécurité clinique. Voir [à propos](@/à-propos/).

## État actuel

Le projet est un squelette en préversion. Certains composants fonctionnent et sont testés, mais il n’existe pas de dossier clinique opérationnel, et le logiciel ne doit pas être utilisé pour la prise en charge de patients. La [page d’état](@/état/) indique ce qui est réalisé et ce qui ne l’est pas.
