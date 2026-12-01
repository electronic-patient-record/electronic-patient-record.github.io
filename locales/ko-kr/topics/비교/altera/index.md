# Altera Digital Health

Allscripts의 옛 병원 사업으로, 지금은 Harris 소속.

공개 자료를 바탕으로 한 메모이며, 2026년 11월 4일에 읽은 것입니다. 여기 적힌 내용은 제품을 직접 사용해 확인한 것이 아닙니다. 공급업체의 주장은 주장일 뿐입니다. 이것은 제품 리뷰가 아니며, "찾지 못함"은 읽은 자료에 언급이 없었다는 뜻일 뿐입니다.

## 개요

Altera는 Harris Healthcare의 사업 부문으로, Harris Healthcare는 2022년에 Allscripts의 병원 및 대형 의원 사업을 인수했습니다. 제품에는 Sunrise, Paragon, TouchWorks가 있습니다. 시장에는 미국, 영국 NHS 급성기 트러스트, 캐나다가 포함됩니다.

## 진료 환경

NHS 트러스트에서 Sunrise의 핵심은 급성기 진료입니다. TouchWorks는 외래 제품입니다. 그 밖의 환경은 읽은 자료로는 확인되지 않았습니다.

## 비교

| 영역 | Altera Digital Health | 이 프로젝트의 현재 |
|---|---|---|
| 범위 | 병원 EHR(Sunrise), 외래(TouchWorks), 소규모 병원(Paragon) | 뼈대: 신원, 동의, 알레르기, 관찰, 의뢰, 감사 |
| 상호 운용성 | 리뷰 사이트에 따르면 FHIR R4, 네트워크 제휴 | 세 가지 리소스에 대한 FHIR R4 및 R5 읽기, 수신 HL7 v2 ADT |
| 모바일 및 환자 접근 | 읽은 자료에서 찾지 못함 | 모바일 레이아웃과 환자 포털은 아직 구축되지 않음 |

## 이 프로젝트에 주는 시사점

비슷한 폭을 갖추는 데 공급업체들도 수십 년이 걸렸으므로, 범위는 좁게 유지해야 합니다. AI가 초안을 쓴 노트는 임상 위험이 있는 기능으로 취급하고, 위험 기록부 항목과 별도의 출처 상태를 두어야 합니다.

[출처가 포함된 전체 메모 읽기(영어)](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/altera/index.md) · [모든 비교](@/비교/)
