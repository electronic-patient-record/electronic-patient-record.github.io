# Altera Digital Health

原 Allscripts 醫院業務，現隸屬 Harris。

基於公開來源的筆記，閱讀於 2026 年 11 月 4 日。這裡的内容都沒有透過使用產品來驗證。供應商的說法只是說法。這不是產品評測，“未找到”僅表示所讀來源沒有提及。

## 它是什麼

Altera 是 Harris Healthcare 的業務部門，後者於 2022 年收購了 Allscripts 的醫院和大型醫师診所業務。產品包括 Sunrise、Paragon 和 TouchWorks。市場包括美國、英國 NHS 急症信托和加拿大。

## 照護場景

急症是 Sunrise 在 NHS 信托中的核心。TouchWorks 是門診產品。其他場景無法從所讀來源確定。

## 比較

| 方面 | Altera Digital Health | 本專案現狀 |
|---|---|---|
| 範圍 | 醫院電子病歷（Sunrise）、門診（TouchWorks）、小型醫院（Paragon） | 框架：身份、同意、過敏、觀察、轉診、稽核 |
| 互通性 | 某評測網站稱支援 FHIR R4；網路合作夥伴關系 | 針對三種資源的 FHIR R4 和 R5 讀取；入站 HL7 v2 ADT |
| 行動版和病人存取 | 在所讀來源中未找到 | 行動版布局和病人門戶尚未構建 |

## 對本專案的影響

供應商達到類似廣度用了數十年，因此範圍應保持聚焦。AI 起草的筆記應視為臨床風險功能，寫入危害日志，並使用單獨的來源狀態。

[閱讀完整筆記及來源（英文）](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/altera/index.md) · [全部比較](@/比較/)
