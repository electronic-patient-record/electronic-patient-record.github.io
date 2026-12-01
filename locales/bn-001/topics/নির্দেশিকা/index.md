# নির্দেশিকা

কোড নামিয়ে কীভাবে রোগী মেলানো চালাবেন।

ধাপগুলোতে নমুনা তথ্য ব্যবহার হয়। প্রকৃত রোগীর তথ্য ব্যবহার করবেন না। আপনার [Git](https://git-scm.com/) ও [Rust](https://rustup.rs/) দরকার; রিপোজিটরি Rust-এর সংস্করণ ঠিক করে দেয়, এবং সঠিকটি নিজে থেকেই ইনস্টল হয়।

## ধাপ ১: কোড নিন

```sh
git clone https://github.com/electronic-patient-record/electronic-patient-record.git
cd electronic-patient-record/electronic-patient-record-matcher-with-rust
```

## ধাপ ২: দুটি রেকর্ড তৈরি করুন

রোগী মেলানো যাচাই করে দুটি রেকর্ড একই ব্যক্তিকে বোঝায় কি না। `a.json` নামে একটি ফাইল তৈরি করুন:

```json
{"names":[{"family":"Rivers","given":["Morgan"]}],"birth_date":"1980-02-14"}
```

প্রথম নামে একটি টাইপের ভুলসহ `b.json` নামে একটি ফাইল তৈরি করুন:

```json
{"names":[{"family":"Rivers","given":["Morgen"]}],"birth_date":"1980-02-14"}
```

## ধাপ ৩: মেলানোর অংশটি চালান

```sh
cargo run -- a.json b.json
```

আউটপুটে একটি সিদ্ধান্ত এবং প্রতিটি ক্ষেত্রের ফলাফল থাকে:

```json
{ "score": 0.98, "decision": "auto_link", "fields": [
  { "field": "family_name", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "given_name", "similarity": 0.93, "note": "similarity 0.93" },
  { "field": "birth_date", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "sex", "similarity": null, "note": "sex unknown on one or both records" }
] }
```

উপরের আউটপুট সংক্ষিপ্ত। `sex` অনুপস্থিত, তাই এর সাদৃশ্য `null` এবং স্কোর থেকে বাদ যায়।

## ধাপ ৪: একটি ক্ষেত্র সরান

JSON বৈধ রেখে `b.json` থেকে `"birth_date"` ক্ষেত্রটি মুছুন, এবং আবার চালান। নামগুলো এখনও মেলে এবং স্কোর উঁচু থাকে, কিন্তু সিদ্ধান্ত `review`-এ বদলে যায়, যার জন্য একজন মানুষকে যাচাই করতে হয়। `conflicts` কারণ জানায়: `birth date not available to confirm the link`।

এই সীমা যাচাই করা হয়নি।

## ধাপ ৫: পরীক্ষা চালান

```sh
cargo test
```

## ধাপ ৬: পরবর্তী ধাপ

- **ক্লিনিশিয়ান ইন্টারফেস:** `electronic-patient-record-ui-with-svelte`-এ `pnpm install` চালিয়ে তারপর `pnpm dev` চালান। এর জন্য Node 26 ও pnpm, এবং সরাসরি তথ্যের জন্য API দরকার।
- **API:** এটি লগইন বাধ্যতামূলক করে, তাই একটি পরিচয় প্রদানকারী দরকার। [README](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/README.md)-তে কমান্ড আছে, আর [উন্নয়নের জন্য Keycloak](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/operations/keycloak/README.md)-এ বাকিটা।
- **স্পেসিফিকেশন:** [সূচি](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/index.md) থেকে শুরু করুন।
- **অবদান:** [সম্পর্কে](@/সম্পর্কে/) দেখুন।
