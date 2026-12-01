# Tutoriel

Comment télécharger le code et exécuter un rapprochement de patients.

Les étapes utilisent des données d’exemple. N’utilisez pas de données réelles de patients. Il vous faut [Git](https://git-scm.com/) et [Rust](https://rustup.rs/) ; le dépôt fixe la version de Rust, et la bonne s’installe d’elle-même.

## Étape 1 : obtenir le code

```sh
git clone https://github.com/electronic-patient-record/electronic-patient-record.git
cd electronic-patient-record/electronic-patient-record-matcher-with-rust
```

## Étape 2 : créer deux dossiers

Le rapprochement de patients évalue si deux dossiers concernent la même personne. Créez un fichier nommé `a.json` :

```json
{"names":[{"family":"Rivers","given":["Morgan"]}],"birth_date":"1980-02-14"}
```

Créez un fichier nommé `b.json` avec une faute de frappe dans le prénom :

```json
{"names":[{"family":"Rivers","given":["Morgen"]}],"birth_date":"1980-02-14"}
```

## Étape 3 : exécuter le module de rapprochement

```sh
cargo run -- a.json b.json
```

La sortie contient une décision et un résultat pour chaque champ :

```json
{ "score": 0.98, "decision": "auto_link", "fields": [
  { "field": "family_name", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "given_name", "similarity": 0.93, "note": "similarity 0.93" },
  { "field": "birth_date", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "sex", "similarity": null, "note": "sex unknown on one or both records" }
] }
```

La sortie ci-dessus est abrégée. `sex` est manquant ; sa similarité est donc `null` et il est exclu du score.

## Étape 4 : retirer un champ

Supprimez le champ `"birth_date"` de `b.json` en gardant un JSON valide, puis relancez. Les noms concordent toujours et le score reste élevé, mais la décision devient `review`, ce qui exige qu’une personne vérifie. `conflicts` en donne la raison : `birth date not available to confirm the link`.

Ces seuils n’ont pas été validés.

## Étape 5 : exécuter les tests

```sh
cargo test
```

## Étape 6 : et ensuite

- **Interface pour cliniciens :** dans `electronic-patient-record-ui-with-svelte`, exécutez `pnpm install` puis `pnpm dev`. Elle nécessite Node 26 et pnpm, ainsi que l’API pour les données en direct.
- **L’API :** elle impose une connexion, donc il faut un fournisseur d’identité. Le [README](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/README.md) donne les commandes, et [Keycloak pour le développement](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/operations/keycloak/README.md) donne le reste.
- **La spécification :** commencez par l’[index](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/index.md).
- **Contribuer :** voir [à propos](@/à-propos/).
