# 현황

빌드 현황, 검토 현황, 프로젝트 수치.

2026년 12월 27일 시점의 스냅샷입니다. 최신 버전은 생성되는 [구현 현황](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/14-implementation-status.md)이며, [변경 이력](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/CHANGELOG.md)에는 각 변경이 하지 않았거나 검증하지 않은 내용이 적혀 있습니다.

## 요약

이 프로젝트는 뼈대입니다. [기능 페이지](@/기능/)의 "구축됨" 아래 항목에는 코드가 있습니다. 임상 기록의 대부분은 아직 구축되지 않았습니다.

## 안전과 검토

- 임상 안전 책임자가 아직 지정되지 않았으므로 **수용되었거나 종결된 위험은 없습니다**.
- 역할 및 권한 표는 초안이며 임상 검토를 받지 않았습니다.
- 임상의, 변호사, 개인정보 보호 책임자 누구도 명세를 검토하지 않았습니다.
- 번역은 사용자가 검토하기 전까지 기계가 작성한 것입니다.
- [위험 기록부](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/governance/clinical-safety/hazard-log.csv)는 공개되어 있습니다.

## 수치

소스 트리에서 센 것입니다. 테스트 수치는 작성된 테스트를 센 것이며, 특정 실행에서 통과한 테스트가 아닙니다.

| 항목 | 값 |
|---|---|
| 서비스 버전 | 0.9.0 |
| 매처 버전 | 0.13.0 |
| 사용자 인터페이스 버전 | 0.9.0 |
| 데이터베이스 마이그레이션 | 64 |
| 경로 등록 | 174 |
| 서비스 테스트 | 1443, 그 외 데이터베이스가 필요한 것 394 |
| 매처 테스트 | 168 |
| 사용자 인터페이스 단위 테스트 | 718 |
| 사용자 인터페이스 종단 간 테스트 | 228 |
| 완료된 작업 | 395 |
| 열린 작업 | 530 |
