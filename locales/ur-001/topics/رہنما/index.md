# رہنما

کوڈ کیسے ڈاؤن لوڈ کریں اور مریض مطابقت کیسے چلائیں۔

مراحل میں نمونہ ڈیٹا استعمال ہوتا ہے۔ مریضوں کا اصل ڈیٹا استعمال نہ کریں۔ آپ کو [Git](https://git-scm.com/) اور [Rust](https://rustup.rs/) چاہییں؛ ریپوزٹری Rust کا ورژن طے کرتی ہے، اور درست ورژن خود انسٹال ہو جاتا ہے۔

## مرحلہ 1: کوڈ حاصل کریں

```sh
git clone https://github.com/electronic-patient-record/electronic-patient-record.git
cd electronic-patient-record/electronic-patient-record-matcher-with-rust
```

## مرحلہ 2: دو ریکارڈ بنائیں

مریض مطابقت جانچتی ہے کہ آیا دو ریکارڈ ایک ہی شخص کے ہیں۔ `a.json` نام کی ایک فائل بنائیں:

```json
{"names":[{"family":"Rivers","given":["Morgan"]}],"birth_date":"1980-02-14"}
```

پہلے نام میں ٹائپ کی غلطی کے ساتھ `b.json` نام کی ایک فائل بنائیں:

```json
{"names":[{"family":"Rivers","given":["Morgen"]}],"birth_date":"1980-02-14"}
```

## مرحلہ 3: مطابقت کرنے والا حصہ چلائیں

```sh
cargo run -- a.json b.json
```

آؤٹ پٹ میں ایک فیصلہ اور ہر خانے کا نتیجہ ہوتا ہے:

```json
{ "score": 0.98, "decision": "auto_link", "fields": [
  { "field": "family_name", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "given_name", "similarity": 0.93, "note": "similarity 0.93" },
  { "field": "birth_date", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "sex", "similarity": null, "note": "sex unknown on one or both records" }
] }
```

اوپر کا آؤٹ پٹ مختصر کیا گیا ہے۔ `sex` غائب ہے، اس لیے اس کی مماثلت `null` ہے اور اسے اسکور سے خارج کیا جاتا ہے۔

## مرحلہ 4: ایک خانہ ہٹائیں

`b.json` سے `"birth_date"` خانہ حذف کریں، JSON کو درست رکھتے ہوئے، اور دوبارہ چلائیں۔ نام اب بھی ملتے ہیں اور اسکور اونچا رہتا ہے، لیکن فیصلہ `review` ہو جاتا ہے، جس میں کسی شخص کو جانچنا ہوتا ہے۔ `conflicts` وجہ بتاتا ہے: `birth date not available to confirm the link`۔

ان حدوں کی توثیق نہیں ہوئی۔

## مرحلہ 5: ٹیسٹ چلائیں

```sh
cargo test
```

## مرحلہ 6: اگلے اقدامات

- **معالجین کا انٹرفیس:** `electronic-patient-record-ui-with-svelte` میں `pnpm install` چلائیں پھر `pnpm dev`۔ اس کے لیے Node 26 اور pnpm، اور براہِ راست ڈیٹا کے لیے API درکار ہے۔
- **API:** یہ لاگ اِن لازمی کرتی ہے، اس لیے شناخت فراہم کنندہ درکار ہے۔ [README](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/README.md) میں احکامات ہیں، اور [ڈیولپمنٹ کے لیے Keycloak](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/operations/keycloak/README.md) میں باقی۔
- **تفصیلات:** [اشاریہ](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/index.md) سے شروع کریں۔
- **تعاون:** [تعارف](@/تعارف/) دیکھیں۔
