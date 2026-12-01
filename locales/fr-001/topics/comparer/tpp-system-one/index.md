# TPP SystmOne

Un système clinique anglais hébergé de façon centralisée, fort en médecine générale.

Note fondée sur des sources publiques, consultées le 4 novembre 2026. Rien de ce qui figure ici n’a été vérifié en utilisant le produit. Les affirmations des fournisseurs ne sont que des affirmations. Il ne s’agit pas d’un test de produit, et « non trouvé » signifie seulement que les sources lues ne le mentionnaient pas.

## De quoi s’agit-il

SystmOne est produit par The Phoenix Partnership (TPP) à Leeds. Il est modulaire et hébergé de façon centralisée, avec des modules pour la médecine générale, le communautaire, la santé de l’enfant, la santé mentale, l’hôpital et les prisons. Les chiffres de cabinets de médecine générale varient selon les sources.

## Cadres de soins

Les soins primaires sont son marché principal. Les modules communautaire et de santé mentale sont utilisés. L’ampleur de l’adoption en soins aigus n’a pas été trouvée.

## Comparaison

| Domaine | TPP SystmOne | Ce projet aujourd’hui |
|---|---|---|
| Périmètre | Dossier modulaire pour tous les cadres de soins, hébergé de façon centralisée | Squelette : identité, consentement, allergies, observations, adressages, audit |
| Interopérabilité | API par application ; partage par organisation, avec un fondement consigné | Lectures FHIR R4 et R5 pour trois ressources ; ADT HL7 v2 entrant |
| Mobile et accès du patient | Mobile optimisé pour le tactile, avec et sans connexion (fournisseur, non daté) | Mise en page mobile et portail patient non réalisés |

## Conséquences pour ce projet

Des erreurs documentées en 2018 indiquent qu’une préférence enregistrée devrait être testée de bout en bout. Le partage pourrait être modélisé en deux sens explicites, chacun avec un fondement consigné, et le statut légal en santé mentale comme un enregistrement et non comme un indicateur.

[Lire la note complète, avec les sources (en anglais)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/tpp-system-one/index.md) · [Toutes les comparaisons](@/comparer/)
