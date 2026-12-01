# Руководство

Как скачать код и запустить сопоставление пациентов.

В шагах используются примеры данных. Не используйте реальные данные пациентов. Вам понадобятся [Git](https://git-scm.com/) и [Rust](https://rustup.rs/); репозиторий фиксирует версию Rust, и нужная версия установится сама.

## Шаг 1: получите код

```sh
git clone https://github.com/electronic-patient-record/electronic-patient-record.git
cd electronic-patient-record/electronic-patient-record-matcher-with-rust
```

## Шаг 2: создайте две записи

Сопоставление пациентов оценивает, относятся ли две записи к одному человеку. Создайте файл `a.json`:

```json
{"names":[{"family":"Rivers","given":["Morgan"]}],"birth_date":"1980-02-14"}
```

Создайте файл `b.json` с опечаткой в имени:

```json
{"names":[{"family":"Rivers","given":["Morgen"]}],"birth_date":"1980-02-14"}
```

## Шаг 3: запустите модуль сопоставления

```sh
cargo run -- a.json b.json
```

Вывод содержит решение и результат по каждому полю:

```json
{ "score": 0.98, "decision": "auto_link", "fields": [
  { "field": "family_name", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "given_name", "similarity": 0.93, "note": "similarity 0.93" },
  { "field": "birth_date", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "sex", "similarity": null, "note": "sex unknown on one or both records" }
] }
```

Вывод выше сокращён. Поле `sex` отсутствует, поэтому его сходство равно `null`, и оно исключается из оценки.

## Шаг 4: уберите поле

Удалите поле `"birth_date"` из `b.json`, сохранив корректный JSON, и запустите снова. Имена по-прежнему совпадают, оценка остаётся высокой, но решение меняется на `review`, то есть требуется проверка человеком. `conflicts` указывает причину: `birth date not available to confirm the link`.

Эти пороги не валидированы.

## Шаг 5: запустите тесты

```sh
cargo test
```

## Шаг 6: что дальше

- **Интерфейс для клиницистов:** в `electronic-patient-record-ui-with-svelte` выполните `pnpm install`, затем `pnpm dev`. Нужны Node 26 и pnpm, а для живых данных — API.
- **API:** он требует входа, поэтому нужен поставщик удостоверений. Команды есть в [README](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/README.md), а остальное — в [Keycloak для разработки](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/operations/keycloak/README.md).
- **Спецификация:** начните с [оглавления](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/index.md).
- **Участие:** см. [о проекте](@/о-проекте/).
