# Alcidion

Un fournisseur coté en Australie de flux de patients, d’observations et d’attribution de tâches.

Note fondée sur des sources publiques, consultées le 4 novembre 2026. Rien de ce qui figure ici n’a été vérifié en utilisant le produit. Les affirmations des fournisseurs ne sont que des affirmations. Il ne s’agit pas d’un test de produit, et « non trouvé » signifie seulement que les sources lues ne le mentionnaient pas.

## De quoi s’agit-il

Alcidion Group est coté en Australie. Son produit principal est Miya Precision, qu’il décrit comme une plateforme d’événements FHIR, avec Miya Observations and Assessments, l’ancien Patientrack. Ses marchés sont l’Australie, la Nouvelle-Zélande et le Royaume-Uni.

## Cadres de soins

Les soins hospitaliers aigus et le flux des urgences sont ses points forts attestés. Les dossiers de soins infirmiers communautaires et les soins primaires n’ont pas été établis.

## Comparaison

| Domaine | Alcidion | Ce projet aujourd’hui |
|---|---|---|
| Périmètre | Modules de flux, d’attribution de tâches, de notes, d’observations et de suivi des résultats | Squelette : identité, consentement, allergies, observations, adressages, audit |
| Interopérabilité | Plateforme d’événements FHIR (fournisseur) | Lectures FHIR R4 et R5 pour trois ressources ; ADT HL7 v2 entrant |
| Mobile et accès du patient | Non trouvé dans les sources lues | Mise en page mobile et portail patient non réalisés |

## Conséquences pour ce projet

Des modules achetés séparément sont une voie d’adoption possible. La conception des adressages en boucle fermée pourrait aussi s’appliquer aux résultats, et il faut prévoir une évaluation dès le début.

[Lire la note complète, avec les sources (en anglais)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/alcidion/index.md) · [Toutes les comparaisons](@/comparer/)
