# System C

Un fournisseur britannique de logiciels de santé et d’action sociale.

Note fondée sur des sources publiques, consultées le 4 novembre 2026. Rien de ce qui figure ici n’a été vérifié en utilisant le produit. Les affirmations des fournisseurs ne sont que des affirmations. Il ne s’agit pas d’un test de produit, et « non trouvé » signifie seulement que les sources lues ne le mentionnaient pas.

## De quoi s’agit-il

Les produits de System C comprennent le DPE CareFlow, auparavant Medway, BadgerNet Maternity and Neonatal, ChemoCare et les systèmes d’action sociale Liquidlogic. Graphnet, qui fournit des dossiers de soins partagés, est une société distincte de la même alliance.

## Cadres de soins

Le fournisseur cite les soins aigus, les urgences, les blocs opératoires, les consultations externes et la pharmacie. La maternité et la néonatologie, ainsi que l’action sociale, sont des points forts spécialisés. La santé mentale n’a pas été trouvée dans les pages lues.

## Comparaison

| Domaine | System C | Ce projet aujourd’hui |
|---|---|---|
| Périmètre | DPE de soins aigus, pharmacie, maternité et action sociale | Squelette : identité, consentement, allergies, observations, adressages, audit |
| Interopérabilité | FHIR revendiqué ; normes de données du NHS | Lectures FHIR R4 et R5 pour trois ressources ; ADT HL7 v2 entrant |
| Mobile et accès du patient | Application Connect (fournisseur) | Mise en page mobile et portail patient non réalisés |

## Conséquences pour ce projet

Le périmètre doit rester étroit, car une ampleur comparable prendrait des années. La sécurité des médicaments exige sa propre analyse des dangers. Les produits distincts de maternité et d’oncologie suggèrent que les vues par spécialité pourraient nécessiter leurs propres structures de données.

[Lire la note complète, avec les sources (en anglais)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/system-c/index.md) · [Toutes les comparaisons](@/comparer/)
