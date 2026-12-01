# Tutorial

Como descarregar o código e executar uma correspondência de pacientes.

Os passos usam dados de exemplo. Não use dados reais de pacientes. Você precisa do [Git](https://git-scm.com/) e do [Rust](https://rustup.rs/); o repositório fixa a versão do Rust, e a certa se instala sozinha.

## Passo 1: obter o código

```sh
git clone https://github.com/electronic-patient-record/electronic-patient-record.git
cd electronic-patient-record/electronic-patient-record-matcher-with-rust
```

## Passo 2: criar dois registos

A correspondência de pacientes avalia se dois registos se referem à mesma pessoa. Crie um ficheiro chamado `a.json`:

```json
{"names":[{"family":"Rivers","given":["Morgan"]}],"birth_date":"1980-02-14"}
```

Crie um ficheiro chamado `b.json` com um erro de digitação no nome:

```json
{"names":[{"family":"Rivers","given":["Morgen"]}],"birth_date":"1980-02-14"}
```

## Passo 3: executar o módulo de correspondência

```sh
cargo run -- a.json b.json
```

A saída contém uma decisão e um resultado para cada campo:

```json
{ "score": 0.98, "decision": "auto_link", "fields": [
  { "field": "family_name", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "given_name", "similarity": 0.93, "note": "similarity 0.93" },
  { "field": "birth_date", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "sex", "similarity": null, "note": "sex unknown on one or both records" }
] }
```

A saída acima está abreviada. O campo `sex` está ausente, então sua similaridade é `null` e ele é excluído da pontuação.

## Passo 4: remover um campo

Apague o campo `"birth_date"` de `b.json`, mantendo o JSON válido, e execute de novo. Os nomes ainda correspondem e a pontuação continua alta, mas a decisão muda para `review`, que exige que uma pessoa confira. `conflicts` dá o motivo: `birth date not available to confirm the link`.

Esses limiares não foram validados.

## Passo 5: executar os testes

```sh
cargo test
```

## Passo 6: próximos passos

- **Interface para clínicos:** em `electronic-patient-record-ui-with-svelte`, execute `pnpm install` e depois `pnpm dev`. Ela precisa do Node 26 e do pnpm, e da API para dados reais.
- **A API:** exige login, então precisa de um provedor de identidade. O [README](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/README.md) tem os comandos, e o [Keycloak para desenvolvimento](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/operations/keycloak/README.md) tem o resto.
- **A especificação:** comece pelo [índice](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/index.md).
- **Contribuir:** veja [sobre](@/sobre/).
