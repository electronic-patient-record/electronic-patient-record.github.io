# Oracle Health (Cerner)

原 Cerner，現為 Oracle 的一部分。

基於公開來源的筆記，閱讀於 2026 年 11 月 4 日。這裡的内容都沒有透過使用產品來驗證。供應商的說法只是說法。這不是產品評測，“未找到”僅表示所讀來源沒有提及。

## 它是什麼

Oracle 收購了成立於 1979 年的 Cerner，交易於 2022 年 6 月完成，並將其更名為 Oracle Health。其主要產品是 Millennium。2024 年 Oracle 宣布了新一代電子病歷。市場包括美國醫院、美國政府、NHS、加拿大、澳大利亞和瑞典。

## 照護場景

急症住院是其核心市場。急診、社區、精神衛生和初級保健的適配情況無法從所讀來源確定。

## 比較

| 方面 | Oracle Health (Cerner) | 本專案現狀 |
|---|---|---|
| 範圍 | 醫院電子病歷（Millennium） | 框架：身份、同意、過敏、觀察、轉診、稽核 |
| 互通性 | FHIR R4，須經啟用許可 | 針對三種資源的 FHIR R4 和 R5 讀取；入站 HL7 v2 ADT |
| 行動版和病人存取 | 在所讀來源中未找到 | 行動版布局和病人門戶尚未構建 |

## 對本專案的影響

美國一位監察長在 2022 年報告說，路由缺陷使醫囑停留在無人監控的隊列中。因此，本專案應測試發往無負責人的目的地的醫囑，並盡早定義停機時的行為。

[閱讀完整筆記及來源（英文）](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/oracle-cerner/index.md) · [全部比較](@/比較/)
