# Nodweddion

Swyddogaethau a adeiladwyd hyd yma, a swyddogaethau a ddyluniwyd ond heb eu hadeiladu.

Mae gan bopeth o dan "Wedi’i adeiladu" god a phrofion yn y gadwrfa. Nid oes dim ohono wedi’i adolygu’n glinigol na’i ddilysu ar gyfer gofal.

## Wedi’i adeiladu

### Hunaniaeth cleifion

Cofrestru a chwilio, gyda gwiriadau dyblygu. Cefnogir cyfuno a dad-gyfuno.

### Paru y gellir ei egluro

Parwr Rust pur gyda rhesymau ar gyfer pob maes. Nid yw byth yn cysylltu gefeilliaid yn awtomatig, ac mae’n gwrthod pan fo tystiolaeth ar goll.

### Rheoli mynediad

Rolau, perthnasoedd gofal, cydsyniad, diben defnyddio a thorri’r gwydr, wedi’u penderfynu yn y gwasanaeth.

### Archwilio cadwyn stwnsh

Pob darlleniad ac ysgrifeniad, mewn llwybr a warchodir gan sbardunau cronfa ddata ac y gellir ei wirio trwy lwybr.

### Data clinigol cychwynnol

Alergeddau, arsylwadau, lluniau cleifion a cheisiadau am ddiwygiad. Mae arwyddion hanfodol yn dangos pryd y cawsant eu mesur a phryd y cawsant eu hysgrifennu. Hefyd restr broblemau, mewnblaniadau, canlyniadau profion gyda llofnod clinigydd, a labeli diogelwch sy’n cuddio rhai cofnodion.

### Adroddiadau am farwolaeth

Caiff marwolaeth ei storio fel adroddiad gyda ffynhonnell a rheswm, a dim ond person all ei gadarnhau neu ei dynnu’n ôl. Mae adroddiad yn dal digwyddiadau allanol yn ôl tra bydd yn sefyll, ac mae marwolaeth wedi’i chadarnhau yn atal mynediad dirprwy a mewngofnodi’r claf ei hun. Nid oes clinigwr na pherson mewn profedigaeth wedi adolygu hyn.

### Anghenion ac addasiadau rhesymol

Yr hyn sydd ei angen ar berson er mwyn defnyddio gofal, fel dehonglydd, print bras neu fynediad heb risiau, o restr sefydlog gyda dyddiad i’w wirio eto. Mae’n ymddangos yn y faner, mae staff yn ei gofnodi, mae cleifion yn gweld ac yn cywiro eu rhai eu hunain, ac mae ar gael fel FHIR Flag. Mae’n hysbysu staff ac nid yw’n newid dim ar ei ben ei hun. Nid oes clinigwr na pherson anabl wedi adolygu hyn.

### Atgyfeiriadau dolen gaeedig

Atgyfeiriadau gyda rhestrau gwaith. Caiff atgyfeiriad heb ymateb ei nodi.

### Rhyngweithredu

Darlleniadau FHIR R4 ac R5 ar gyfer Patient, AllergyIntolerance ac Observation. Porthiant HL7 v2 ADT i mewn, gyda chiw adolygu ar gyfer negeseuon a wrthodwyd.

### Rhyngwyneb clinigwyr

SvelteKit gyda backend-for-frontend: nid yw’r porwr yn dal unrhyw docyn. 52 locale wedi’u hysgrifennu gan beiriant.

## Wedi’i ddylunio, heb ei adeiladu

Mae gan bob un o’r rhain fanyleb neu dudalen ymchwil, a dim cod eto.

- Y rhan fwyaf o’r cofnod clinigol: cyfarfyddiadau, archebion, nodiadau a rhagnodi
- Llwybrau gofal wedi’u dylunio a’u hailddylunio gan glinigwyr
- Proffiliau lleoliad ar gyfer acíwt, cymuned ac iechyd meddwl, a golygon arbenigedd
- Cynlluniau symudol ar gyfer y cofnod
- Amgylchedd hyfforddi a [haen hyfforddi](https://github.com/electronic-patient-record/electronic-patient-record/blob/main/spec/training-overlay/index.md)
- Mewnforio swmp ac allforio swmp FHIR
- Gwneud copi wrth gefn ac adfer

Gweler yr [ymchwil](@/ymchwil/) y tu ôl iddynt.
