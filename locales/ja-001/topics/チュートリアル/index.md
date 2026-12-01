# チュートリアル

コードをダウンロードして患者照合を実行する方法。

手順ではサンプルデータを使います。実在の患者データは使わないでください。[Git](https://git-scm.com/) と [Rust](https://rustup.rs/) が必要です。リポジトリが Rust のバージョンを固定しており、正しいバージョンが自動でインストールされます。

## ステップ 1: コードを取得する

```sh
git clone https://github.com/electronic-patient-record/electronic-patient-record.git
cd electronic-patient-record/electronic-patient-record-matcher-with-rust
```

## ステップ 2: 2 つの記録を作る

患者照合は、2 つの記録が同じ人物を指すかどうかを評価します。`a.json` というファイルを作成します。

```json
{"names":[{"family":"Rivers","given":["Morgan"]}],"birth_date":"1980-02-14"}
```

名前に入力ミスがある `b.json` というファイルを作成します。

```json
{"names":[{"family":"Rivers","given":["Morgen"]}],"birth_date":"1980-02-14"}
```

## ステップ 3: 照合機能を実行する

```sh
cargo run -- a.json b.json
```

出力には、判定と各フィールドの結果が含まれます。

```json
{ "score": 0.98, "decision": "auto_link", "fields": [
  { "field": "family_name", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "given_name", "similarity": 0.93, "note": "similarity 0.93" },
  { "field": "birth_date", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "sex", "similarity": null, "note": "sex unknown on one or both records" }
] }
```

上の出力は短縮してあります。`sex` は欠けているため、類似度は `null` となり、スコアから除外されます。

## ステップ 4: フィールドを 1 つ取り除く

`b.json` から `"birth_date"` フィールドを、JSON が正しいまま削除して、もう一度実行します。名前は一致し、スコアも高いままですが、判定は `review` に変わり、人による確認が必要になります。`conflicts` が理由を示します: `birth date not available to confirm the link`。

これらのしきい値は検証されていません。

## ステップ 5: テストを実行する

```sh
cargo test
```

## ステップ 6: 次のステップ

- **臨床医向けインターフェース:** `electronic-patient-record-ui-with-svelte` で `pnpm install` を実行してから `pnpm dev` を実行します。Node 26 と pnpm、そしてライブデータ用の API が必要です。
- **API:** ログインを強制するため、ID プロバイダーが必要です。コマンドは [README](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/README.md) に、残りは[開発用 Keycloak](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/operations/keycloak/README.md) にあります。
- **仕様:** [索引](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/index.md)から始めてください。
- **貢献:** [概要](@/概要/)をご覧ください。
