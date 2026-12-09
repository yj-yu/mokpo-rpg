# HANDOFF: 목포대 RPG

국립목포대학교(Mokpo National University) 도림캠퍼스 3D 캠퍼스 RPG. 2026-12-03 전국 국립대, 과학기술원 확장(지역중심 국립대)으로 만들었다. 지거국 9곳(kyungpook-rpg 등)과 같은 공용 엔진을 그대로 복사했다.

## 지금 상태
- 공개 주소: https://yj-yu.github.io/mokpo-rpg/ (main push → `.github/workflows/pages.yml` 배포. Settings → Pages → Source가 GitHub Actions)
- 지도(2026-12-03): `tools/site.json` origin 126.4377E 34.9103N, bbox 126.4285~126.4470, 34.9030~34.9175, 캠퍼스 경계 OSM way 469063075. 건물 356채(캠퍼스 안 39채).
  다시 만들기: `python3 tools/fetch_osm.py && python3 tools/build_campus.py && python3 tools/name_generic.py`
- OSM 건물 이름이 거의 없다(박물관, 한울관, 공과대학 3호관(B20), 생활과학대학만). 나머지 35채는 `tools/name_generic.py`가 '강의동 N', '생활관 N' 임시 이름을 단다(북쪽부터 번호, `gen: 1`). 진짜 이름은 공개 자료로 확인한 뒤 `site.json`의 `overrides_osm`(osm id → {n, en})에 적는다. 임시 이름이 바뀌면 `campus-traffic.js`의 CampusPeople 이름도 같이 바꾼다.
- 시작: `school.js` start [-480,233](영산로에서 목포대학교도로로 들어온 서쪽 입구 안), yaw 2.28. 학교 색 #0d398f, #139383(위키백과 전용색상).
- 명소(`content/roles.json`): 서쪽 입구, 분수대, 대운동장, 소운동장, 잔디 광장, 도림리 대학가, 승달산 자락(고도 최고점).

## KAIST 시스템(2026-12-03, 시립대 RPG 이식본에서 복사)
- 사람 캐릭터, 주먹(combat.js), 차 타기와 차 뺏기, 운전, 차종(fleet-*.js), 셔틀(campus-olev-model.js), 수배와 순찰차(wanted.js), 셔틀 운전 알바(shuttle-job.js), HUD와 미니맵(ui.js, ui.css), player.js 를 KAIST RPG에서 그대로 가져온 시립대판(yj-yu/UOS-rpg 59a6cd9)을 옮기고, 시립대 이름과 시작점은 `window.SCHOOL`에서 읽게 바꿨다. 예전 공용 `gta.js`는 뺐다.
- `campus-gta.js`: campus.json 길 선으로 K.roadAt, 지형으로 K.walkHeightAt, 셔틀 노선과 정류장(STOPS).
- `campus-traffic.js`: 차가 도는 고리(CampusTraffic)와 행인 자리(CampusPeople). 도림캠퍼스 차도는 가운데 길 하나에 고리가 북쪽 강의동 쪽에만 있어, 셔틀(olev)은 박물관 고리, 가운데 길, 북쪽 고리를 잇는 아령 모양으로 돈다(오갈 때 양쪽 차로). 고리는 `python3 tools/traffic_loops.py` 출력에서 골랐다. 차도 꼭짓점은 campus.json 길 꼭짓점과 정확히 같아야 한다(지도를 다시 만들면 다시 골라야 함).
- 시험: `node tests/run.js tests/boot.js /tmp/out`, `node tests/run.js tests/gta.js /tmp/out`(차 타기, 운전).

## 남은 일
- 건물 진짜 이름 채우기(대학본부, 중앙도서관, 학생회관, 예술관, 학생생활관 각 동 등). 공개 캠퍼스 안내도에서 위치를 확인할 것.
- 서쪽 입구에서 캠퍼스 가운데로 들어오는 목포대학교도로(tertiary)는 차 고리에 없다.

## 생활 기능

| 파일 | 학교마다? | 내용 |
| --- | --- | --- |
| `campus-audio.js`, `campus-food.js`, `campus-critters.js`, `campus-daily.js`, `campus-photo.js`, `campus-lamps.js` | 같음 | 생활 기능. 파일 없는 Web Audio 소리(🔊), 식당 카드의 학식 버프(K.speedMul, 체력 회복, 하루 세 끼), 고양이와 비둘기(InstancedMesh, E로 쓰다듬기), 오늘의 도전 3개(🎯, K.clock.day마다), 사진(P, 사진첩 Shift+P, 📷), 큰길 가로등(InstancedMesh 2개, 밤에 발광). ui.js가 카드를 열 때 `K.emit("card", {B, res, row})`를 내서 카드에 단추를 단다. 저장 키는 `SCHOOL.id + ".food"` 처럼 학교별. 테스트 `tests/featurestest.js`, 다른 저장소에는 `gen/add_features.py` |
| `campus-talk.js`, `campus-encounters.js` | 같음 | 걷는 사람(K.combat.pedestrians)에게 E로 말 걸기, 가끔 심부름 부탁(K.errand: 목적지 빛기둥, 남은 거리와 시간). 돌발 사건(K.encounters.spawn: 잃어버린 지갑, 버스킹, 소나기)이 몇 분마다, 자동 테스트에서는 꺼짐. 걷는 사람이 붙을 건물은 school-routes.js가 `window.CampusPeople`로 정한다(학교 파일에 있으면 그것). 테스트 `tests/talktest.js` |
| `campus-travel.js` | 같음 | 캠퍼스 여권과 여행. 허브(yj-yu/univ-rpg)의 passport.js(localStorage `univ.passport.v1`, 같은 출처라 모든 게임이 공유)를 불러 쓰고, 못 불러오면 같은 형식의 대체판. 시작 때 stamp(SCHOOL.id), 학교 XP를 Passport.xp로. 🧭 창은 허브 games.json의 캠퍼스를 가나다 순으로 보여 주고 Passport.travel로 이동(멀티 방에 있으면 ?room=&autojoin=1). ?from=으로 오면 환영과 첫 방문 30 XP. 멀티 이름과 여권 이름을 서로 채운다. SCHOOL.id는 games.json id와 같아야 한다. 테스트 `tests/traveltest.js` |
| `campus-chat.js`, `server/chat.js` | 같음 | 쉬운 온라인과 전체 채팅. 시작 2.5초 뒤 이 학교 광장 방(plaza)에 여권 이름으로 자동 접속(localStorage `univ.online`=off면 안 함, 자동 테스트에서도 안 함). 같은 서버 `/ws?chat=1`(Cloudflare ChatHub DO 하나, 로컬은 index.js)로 모든 캠퍼스 한 채널, 최근 80개 기록, 200자, 1.5초에 한 번. 탭: 전체, 우리 학교, 우리 방. T 키, 💬. 테스트 `node tests/chattest.js`, `node --test server/chat.test.js` |

- `campus-clock.js`: 게임 시계(K.clock: hour, day, night, setTime)와 아침 저녁 하늘빛. 키 `SCHOOL.id + ".worldclock.v1"`. HUD에 시각과 빠르기 단추. 오늘의 도전, 가로등이 이 시계를 읽는다.
## 상징물과 로딩 화면
- `mascot.js`: `SCHOOL.mascot`(kind, name, about, 색, cast)을 읽어 상징물을 낮은 폴리곤 도형으로 만들어 캠퍼스에 풀어 놓는다(캐릭터마다 InstancedMesh 하나). 다가가면 인사하고 처음 만날 때 경험치, 모두 만나면 보너스.
- `loading.js`: 학교 색(`SCHOOL.colors`), 이름, 상징물 3D 미리 보기, `content/facts.json` 상식과 꿀팁. API `window.KaistLoading`.
- 학교별 값은 `school.js` 끝의 `school-mascot` 블록. kind 목록은 mascot.js 머리말. 공식 마스코트가 없는 학교는 이름에 "(게임 창작)"을 붙인다.

## 휴대폰 성능과 살아 있는 사람(2026-12-03)
- `campus-perf.js`: 휴대폰이나 `?gfx=low`면 도는 차를 220m 안에서만 그린다(`K.trafficRange`, vehicles.js `displayTraffic`가 읽음). 차와 사람 수는 줄이지 않는다. 멀티플레이(campus-session.js)가 번호로 맞추므로 모든 기기에서 같아야 한다. 걷는 사람은 InstancedMesh라 그리기 호출이 거의 늘지 않는다. 노는 동안 3초마다 rAF로 fps를 재서 목표(휴대폰 30, 그 밖 45)보다 낮으면 해상도, 그림자, 차 범위 순으로 한 단계씩 내리고 넉넉하면 되돌린다. `?perf=off` 끄기, `?perf=full` 휴대폰도 처음 범위 그대로, 자동 테스트에서는 런타임 조절을 쉰다(`?perf=auto`로 강제). `K.perf.calls()`로 그리기 호출 수.
- `campus-mind.js`: 관악 RPG `npc-mind.js`를 학교 공용으로 줄여 옮긴 것. 걷는 사람(번호와 SCHOOL.id로 이름, 말투, 취미, 고민 고정)이 호감 4단계, 기분, 기억, 대화 기록을 갖는다. 날마다 학교 건물 이름으로 소문 3개(+레벨 5 이상이면 플레이어 소문). 카드 단추: 요즘 어때요, 들은 소문, 직접 말하기, ⚙️ AI 대화 설정. campus-talk.js의 `K.emit("talk", {offer, person})`에 붙는다(부탁 카드는 그대로).
- Claude 대화는 선택: 플레이어가 자기 API 키를 넣는다(localStorage `campus.claudeKey`, 같은 github.io라 다른 학교 판과 공유, 관악판 `gwanak.claudeKey`도 읽음). SDK `vendor/anthropic-sdk.js`(관악판과 같은 번들)는 키가 있을 때 처음 말할 때만 받는다. 기본 모델 claude-opus-5-5, effort low, JSON 스키마 출력, Opus는 `fallbacks:"default"`. 키가 없거나 실패하면 미리 쓴 대답. 저장소 어디에도 키를 넣지 않는다.
- 테스트 `tests/mindtest.js`.

## 캠퍼스 랜드마크
- `campus-landmarks.js` + `SCHOOL.landmarks`: 정문, 시계탑, 석탑, 조형물 등 대표 랜드마크를 실제 OSM 자리에. 자세한 것은 `docs/LANDMARKS.md`.

## 2026-12-09 공용 캐릭터 승차 회귀 (RIG-004)
- 경북대 자체 QA 성공판의 avatar 및 회귀 테스트 3개 파일만 이식. 목포대 실제 남녀 GLB 및 Three mixer 격리 검사: 이전 repeat 0 UpperLegL quaternion drift 0.5366223274177674 실패, 수정 7200 단언과 JS 문법 3개 통과. 기존 학교별 QA 및 starter-entry 유지, 신규 테스트 경로만 트리거 추가. 공개 화면/실기기 FPS/실서버 다중 접속 미검증; 새 Actions 결과 확인 필요.
