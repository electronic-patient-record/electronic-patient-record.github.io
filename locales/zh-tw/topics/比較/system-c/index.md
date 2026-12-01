# System C

英國醫療和社會照護軟體供應商。

基於公開來源的筆記，閱讀於 2026 年 11 月 4 日。這裡的内容都沒有透過使用產品來驗證。供應商的說法只是說法。這不是產品評測，“未找到”僅表示所讀來源沒有提及。

## 它是什麼

System C 的產品包括原名 Medway 的 CareFlow EPR、BadgerNet Maternity and Neonatal、ChemoCare 和 Liquidlogic 社會照護系統。提供共用照護記錄的 Graphnet 是同一聯盟中的另一家公司。

## 照護場景

供應商聲稱覆蓋急症、急診、手術室、門診和藥房。產科與新生兒以及社會照護是專長。所讀頁面未提及精神衛生。

## 比較

| 方面 | System C | 本專案現狀 |
|---|---|---|
| 範圍 | 急症電子病歷、藥房、產科和社會照護 | 框架：身份、同意、過敏、觀察、轉診、稽核 |
| 互通性 | 聲稱支援 FHIR；NHS 資料標準 | 針對三種資源的 FHIR R4 和 R5 讀取；入站 HL7 v2 ADT |
| 行動版和病人存取 | Connect 應用（供應商） | 行動版布局和病人門戶尚未構建 |

## 對本專案的影響

範圍應保持聚焦，因為達到類似廣度需要多年。用藥安全需要單獨的危害分析。產科和腫瘤科為獨立產品，這表明專科視圖可能需要各自的資料結構。

[閱讀完整筆記及來源（英文）](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/system-c/index.md) · [全部比較](@/比較/)
