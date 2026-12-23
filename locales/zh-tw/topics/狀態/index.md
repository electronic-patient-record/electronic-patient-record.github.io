# 狀態

構建狀態、審查狀態和專案資料。

2026 年 12 月 23 日的快照。最新版本是自動生成的[實現狀態](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/14-implementation-status.md)，[變更日志](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/CHANGELOG.md)說明每項更改未做或未驗證的内容。

## 概要

本專案是一個框架。[功能頁面](@/功能/)上“已構建”下的各項都有程式碼。臨床記錄的大部分内容尚未構建。

## 安全與審查

- 尚未任命臨床安全官，因此**沒有任何危害被接受或關閉**。
- 角色和權限表只是初稿，未經過臨床審查。
- 沒有臨床醫生、律师或資料保護官審查過這些規範。
- 譯文由機器撰寫，直到有使用該語言的人審校。
- [危害日志](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/governance/clinical-safety/hazard-log.csv)是公開的。

## 資料

從原始碼樹統計。測試數字統計的是已編寫的測試，而不是某次執行中透過的測試。

| 事實 | 數值 |
|---|---|
| 服務版本 | 0.4.0 |
| 比對器版本 | 0.11.0 |
| 使用者介面版本 | 0.4.0 |
| 資料庫遷移 | 62 |
| 路由注冊 | 174 |
| 服務測試 | 1384 項，另有 376 項需要資料庫 |
| 比對器測試 | 160 |
| 使用者介面單元測試 | 692 |
| 使用者介面端對端測試 | 226 |
| 已完成任務 | 345 |
| 待完成任務 | 520 |
