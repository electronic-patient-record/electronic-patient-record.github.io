# Nervecentre

Un DPE de soins aigus pour les trusts du NHS, à l’origine une plateforme mobile de flux de travail.

Note fondée sur des sources publiques, consultées le 4 novembre 2026. Rien de ce qui figure ici n’a été vérifié en utilisant le produit. Les affirmations des fournisseurs ne sont que des affirmations. Il ne s’agit pas d’un test de produit, et « non trouvé » signifie seulement que les sources lues ne le mentionnaient pas.

## De quoi s’agit-il

Nervecentre a débuté comme une plateforme mobile pour les flux de travail cliniques, les tâches et les observations électroniques. Un article de conseil indique qu’il est devenu un DPE complet de soins aigus. La presse spécialisée rapporte de longs contrats avec plusieurs trusts du NHS England.

## Cadres de soins

Les services de soins aigus ont les preuves les plus solides. Il est utilisé dans certains trusts intégrés de soins aigus et communautaires. L’adéquation à la santé mentale au sens large n’a pas été établie. Ce n’est pas un système de médecine générale.

## Comparaison

| Domaine | Nervecentre | Ce projet aujourd’hui |
|---|---|---|
| Périmètre | DPE de soins aigus, qui couvrirait la prescription, les notes, les lits et la sortie | Squelette : identité, consentement, allergies, observations, adressages, audit |
| Interopérabilité | API FHIR et alignement sur BaRS revendiqués | Lectures FHIR R4 et R5 pour trois ressources ; ADT HL7 v2 entrant |
| Mobile et accès du patient | Appareils portables d’abord | Mise en page mobile et portail patient non réalisés |

## Conséquences pour ce projet

Les règles d’escalade et la génération de tâches devraient être prioritaires sur la saisie. Les rapports de Nottingham indiquent que le Wi-Fi, la prise en charge des appareils et l’assistance hors heures ouvrables doivent être traités comme des exigences pour l’usage mobile.

[Lire la note complète, avec les sources (en anglais)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/nervecentre/index.md) · [Toutes les comparaisons](@/comparer/)
