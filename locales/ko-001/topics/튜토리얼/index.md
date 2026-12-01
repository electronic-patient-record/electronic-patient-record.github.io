# 튜토리얼

코드를 내려받고 환자 매칭을 실행하는 방법.

이 단계에서는 샘플 데이터를 사용합니다. 실제 환자 데이터는 사용하지 마세요. [Git](https://git-scm.com/)과 [Rust](https://rustup.rs/)가 필요합니다. 저장소가 Rust 버전을 고정하며, 올바른 버전이 스스로 설치됩니다.

## 1단계: 코드 가져오기

```sh
git clone https://github.com/electronic-patient-record/electronic-patient-record.git
cd electronic-patient-record/electronic-patient-record-matcher-with-rust
```

## 2단계: 기록 두 개 만들기

환자 매칭은 두 기록이 같은 사람을 가리키는지 평가합니다. `a.json`이라는 파일을 만드세요.

```json
{"names":[{"family":"Rivers","given":["Morgan"]}],"birth_date":"1980-02-14"}
```

이름에 오타가 있는 `b.json`이라는 파일을 만드세요.

```json
{"names":[{"family":"Rivers","given":["Morgen"]}],"birth_date":"1980-02-14"}
```

## 3단계: 매처 실행

```sh
cargo run -- a.json b.json
```

출력에는 결정과 각 필드의 결과가 들어 있습니다.

```json
{ "score": 0.98, "decision": "auto_link", "fields": [
  { "field": "family_name", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "given_name", "similarity": 0.93, "note": "similarity 0.93" },
  { "field": "birth_date", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "sex", "similarity": null, "note": "sex unknown on one or both records" }
] }
```

위 출력은 줄인 것입니다. `sex`가 없으므로 유사도는 `null`이고 점수에서 제외됩니다.

## 4단계: 필드 하나 제거하기

`b.json`에서 `"birth_date"` 필드를 JSON이 유효하도록 유지하면서 삭제한 뒤 다시 실행하세요. 이름은 여전히 일치하고 점수도 높게 유지되지만, 결정은 `review`로 바뀌어 사람이 확인해야 합니다. `conflicts`가 이유를 알려 줍니다: `birth date not available to confirm the link`.

이 임계값은 검증되지 않았습니다.

## 5단계: 테스트 실행

```sh
cargo test
```

## 6단계: 다음 단계

- **임상의용 인터페이스:** `electronic-patient-record-ui-with-svelte`에서 `pnpm install`을 실행한 다음 `pnpm dev`를 실행하세요. Node 26과 pnpm, 그리고 실시간 데이터를 위한 API가 필요합니다.
- **API:** 로그인을 강제하므로 ID 공급자가 필요합니다. 명령어는 [README](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/README.md)에 있고, 나머지는 [개발용 Keycloak](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/operations/keycloak/README.md)에 있습니다.
- **명세:** [색인](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/index.md)에서 시작하세요.
- **기여:** [소개](@/소개/)를 보세요.
