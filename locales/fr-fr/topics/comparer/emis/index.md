# EMIS

Un grand système anglais de médecine générale et de soins communautaires.

Note fondée sur des sources publiques, consultées le 4 novembre 2026. Rien de ce qui figure ici n’a été vérifié en utilisant le produit. Les affirmations des fournisseurs ne sont que des affirmations. Il ne s’agit pas d’un test de produit, et « non trouvé » signifie seulement que les sources lues ne le mentionnaient pas.

## De quoi s’agit-il

EMIS produit EMIS Web, EMIS-X et l’application Patient Access. Son actionnariat a changé en 2023 puis de nouveau en 2026. La presse rapporte qu’EMIS Web est utilisé par plus de la moitié des cabinets de médecine générale anglais, ce qui doit être lu comme une estimation.

## Cadres de soins

Les soins primaires sont son marché principal. Le communautaire est un produit nommé. Un usage en soins aigus n’a pas été trouvé dans les sources lues.

## Comparaison

| Domaine | EMIS | Ce projet aujourd’hui |
|---|---|---|
| Périmètre | Dossiers de médecine générale et communautaires | Squelette : identité, consentement, allergies, observations, adressages, audit |
| Interopérabilité | FHIR via GP Connect, et IM1 | Lectures FHIR R4 et R5 pour trois ressources ; ADT HL7 v2 entrant |
| Mobile et accès du patient | EMIS-X Mobile et l’application Patient Access | Mise en page mobile et portail patient non réalisés |

## Conséquences pour ce projet

Des pannes ont été signalées en 2024 et 2026 ; un mode dégradé devrait donc être spécifié, avec un accès en lecture seule et un repli sur papier. Les courriers non remis devraient être signalés, et l’accord sous-jacent à chaque partage consigné.

[Lire la note complète, avec les sources (en anglais)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/emis/index.md) · [Toutes les comparaisons](@/comparer/)
