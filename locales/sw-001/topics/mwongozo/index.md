# Mwongozo

Jinsi ya kupakua msimbo na kuendesha ulinganishaji wa wagonjwa.

Hatua hizi zinatumia data ya mfano. Usitumie data halisi ya wagonjwa. Unahitaji [Git](https://git-scm.com/) na [Rust](https://rustup.rs/); hazina huweka toleo la Rust, na toleo sahihi hujisakinisha lenyewe.

## Hatua ya 1: pata msimbo

```sh
git clone https://github.com/electronic-patient-record/electronic-patient-record.git
cd electronic-patient-record/electronic-patient-record-matcher-with-rust
```

## Hatua ya 2: tengeneza rekodi mbili

Ulinganishaji wa wagonjwa hutathmini kama rekodi mbili zinamrejelea mtu yuleyule. Tengeneza faili iitwayo `a.json`:

```json
{"names":[{"family":"Rivers","given":["Morgan"]}],"birth_date":"1980-02-14"}
```

Tengeneza faili iitwayo `b.json` yenye kosa la kuandika kwenye jina la kwanza:

```json
{"names":[{"family":"Rivers","given":["Morgen"]}],"birth_date":"1980-02-14"}
```

## Hatua ya 3: endesha kilinganishi

```sh
cargo run -- a.json b.json
```

Towe lina uamuzi na matokeo kwa kila sehemu:

```json
{ "score": 0.98, "decision": "auto_link", "fields": [
  { "field": "family_name", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "given_name", "similarity": 0.93, "note": "similarity 0.93" },
  { "field": "birth_date", "similarity": 1.0, "note": "similarity 1.00" },
  { "field": "sex", "similarity": null, "note": "sex unknown on one or both records" }
] }
```

Towe lililo juu limefupishwa. `sex` inakosekana, kwa hiyo mfanano wake ni `null` na hutengwa kwenye alama.

## Hatua ya 4: ondoa sehemu moja

Futa sehemu `"birth_date"` kutoka `b.json`, ukiweka JSON halali, kisha endesha tena. Majina bado yanalingana na alama inabaki juu, lakini uamuzi unabadilika kuwa `review`, unaohitaji mtu akague. `conflicts` inatoa sababu: `birth date not available to confirm the link`.

Vizingiti hivi havijathibitishwa.

## Hatua ya 5: endesha majaribio

```sh
cargo test
```

## Hatua ya 6: hatua zinazofuata

- **Kiolesura cha wataalamu wa kliniki:** katika `electronic-patient-record-ui-with-svelte`, endesha `pnpm install` kisha `pnpm dev`. Kinahitaji Node 26 na pnpm, na API kwa data ya moja kwa moja.
- **API:** inalazimisha kuingia, kwa hiyo inahitaji mtoa utambulisho. [README](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/README.md) ina amri, na [Keycloak kwa uundaji](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/operations/keycloak/README.md) ina zilizobaki.
- **Vipimo:** anzia kwenye [faharasa](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/index.md).
- **Kuchangia:** tazama [kuhusu](@/kuhusu/).
