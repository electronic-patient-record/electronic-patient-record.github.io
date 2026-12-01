# Oracle Health (Cerner)

L’ancienne Cerner, désormais intégrée à Oracle.

Note fondée sur des sources publiques, consultées le 4 novembre 2026. Rien de ce qui figure ici n’a été vérifié en utilisant le produit. Les affirmations des fournisseurs ne sont que des affirmations. Il ne s’agit pas d’un test de produit, et « non trouvé » signifie seulement que les sources lues ne le mentionnaient pas.

## De quoi s’agit-il

Oracle a racheté Cerner, fondée en 1979, dans une opération conclue en juin 2022, et l’a renommée Oracle Health. Son produit principal est Millennium. En 2024, Oracle a annoncé un DSE de nouvelle génération. Ses marchés comprennent les hôpitaux américains, le gouvernement des États-Unis, le NHS, le Canada, l’Australie et la Suède.

## Cadres de soins

Les soins hospitaliers aigus sont son marché principal. L’adéquation aux urgences, aux soins communautaires, à la santé mentale et aux soins primaires n’a pas été établie à partir des sources lues.

## Comparaison

| Domaine | Oracle Health (Cerner) | Ce projet aujourd’hui |
|---|---|---|
| Périmètre | DSE hospitalier (Millennium) | Squelette : identité, consentement, allergies, observations, adressages, audit |
| Interopérabilité | FHIR R4, avec activation soumise à autorisation | Lectures FHIR R4 et R5 pour trois ressources ; ADT HL7 v2 entrant |
| Mobile et accès du patient | Non trouvé dans les sources lues | Mise en page mobile et portail patient non réalisés |

## Conséquences pour ce projet

Un inspecteur général américain a rapporté en 2022 qu’un défaut d’acheminement laissait des prescriptions dans une file non surveillée. Ce projet devrait donc tester les prescriptions envoyées vers des destinations sans responsable, et définir tôt le comportement en cas d’indisponibilité.

[Lire la note complète, avec les sources (en anglais)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/oracle-cerner/index.md) · [Toutes les comparaisons](@/comparer/)
