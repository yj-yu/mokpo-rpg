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
