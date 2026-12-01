# InterSystems TrakCare

Un système d’information hospitalier utilisé dans de nombreux pays.

Note fondée sur des sources publiques, consultées le 4 novembre 2026. Rien de ce qui figure ici n’a été vérifié en utilisant le produit. Les affirmations des fournisseurs ne sont que des affirmations. Il ne s’agit pas d’un test de produit, et « non trouvé » signifie seulement que les sources lues ne le mentionnaient pas.

## De quoi s’agit-il

TrakCare est produit par InterSystems, une société privée basée à Boston, et repose sur sa plateforme IRIS for Health. Le fournisseur affirme qu’il est utilisé dans plus de 600 hôpitaux de 29 pays, ce qui n’a pas été compté de manière indépendante. Les preuves publiques couvrent l’Écosse, l’Angleterre, l’Irlande, l’Australie et l’Asie.

## Cadres de soins

Les soins aigus et ambulatoires sont son cœur de métier. Un usage en santé mentale est signalé en Écosse et en Irlande. Les soins communautaires et primaires n’ont pas été trouvés.

## Comparaison

| Domaine | InterSystems TrakCare | Ce projet aujourd’hui |
|---|---|---|
| Périmètre | Système hospitalier, avec planification, prescriptions et gestion de la santé mentale | Squelette : identité, consentement, allergies, observations, adressages, audit |
| Interopérabilité | FHIR, SMART on FHIR et profils NHS (fournisseur) | Lectures FHIR R4 et R5 pour trois ressources ; ADT HL7 v2 entrant |
| Mobile et accès du patient | Revendication « mobile d’abord » (fournisseur) | Mise en page mobile et portail patient non réalisés |

## Conséquences pour ce projet

Les difficultés signalées lors de la mise en service portaient sur la qualité des données et les rapports sur les délais d’attente ; les données de migration devraient donc être testées tôt. Le déploiement conseil par conseil en Écosse est un modèle de déploiement par étapes selon le cadre de soins.

[Lire la note complète, avec les sources (en anglais)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/intersystems-trakcare/index.md) · [Toutes les comparaisons](@/comparer/)
