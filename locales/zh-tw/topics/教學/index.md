# 教學

如何下載程式碼並執行一次病人比對。

以下步驟使用範例資料。請勿使用真實病人資料。您需要 [Git](https://git-scm.com/) 和 [Rust](https://rustup.rs/)；儲存庫固定了 Rust 版本，正確的版本會自動安裝。

## 第 1 步：取得程式碼

```sh
git clone https://github.com/electronic-patient-record/electronic-patient-record.git
cd electronic-patient-record/electronic-patient-record-matcher-with-rust
```

## 第 2 步：創建兩份記錄

病人比對用於評估兩份記錄是否指向同一個人。創建一個名為 `a.json` 的檔案：

```json
{"names":[{"family":"Rivers","given":["Morgan"]}],"birth_date":"1980-02-14"}
```

創建一個名為 `b.json` 的檔案，名字中有一處拼寫錯誤：

```json
{"names":[{"family":"Rivers","given":["Morgen"]}],"birth_date":"1980-02-14"}
```

## 第 3 步：執行比對器

```sh
cargo run -- a.json b.json
```

輸出包含一個決定和每個字段的結果：

```json
{ "score": 0.98, "decision": "auto_link", "fields": [
  { "field": "family_name", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "given_name", "similarity": 0.93, "note": "similarity 0.93" },
  { "field": "birth_date", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "sex", "similarity": null, "note": "sex unknown on one or both records" }
] }
```

以上輸出已縮短。`sex` 缺失，因此相似度為 `null`，不計入得分。

## 第 4 步：刪除一個字段

從 `b.json` 中刪除 `"birth_date"` 字段，保持 JSON 有效，然後再次執行。姓名仍然比對，得分仍然較高，但決定變為 `review`，需要人工檢查。`conflicts` 給出了原因：`birth date not available to confirm the link`。

這些閾值尚未經過驗證。

## 第 5 步：執行測試

```sh
cargo test
```

## 第 6 步：後續步驟

- **臨床介面：** 在 `electronic-patient-record-ui-with-svelte` 中執行 `pnpm install`，然後執行 `pnpm dev`。它需要 Node 26 和 pnpm，實時資料還需要 API。
- **API：** 它強制登入，因此需要身份提供方。[README](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/README.md) 中有命令，其餘内容見[用於開發的 Keycloak](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/operations/keycloak/README.md)。
- **規範：** 從[索引](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/index.md)開始。
- **貢獻：** 請參閱[關於](@/關於/)。
