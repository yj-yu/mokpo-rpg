/* school.js: 이 저장소의 학교 설정. 엔진 파일은 지거국, 국립대 *-rpg 저장소가 같고 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   campus.json 은 국립목포대학교 도림캠퍼스 OSM 지도(2026-12-03). start 는 목포대학교도로로 들어선 서쪽 입구. */
window.SCHOOL = {
 "id": "mokpo",
 "short": [
  "목포대",
  "MNU"
 ],
 "full": [
  "국립목포대학교",
  "Mokpo National University"
 ],
 "campus": [
  "도림캠퍼스",
  "Dorim campus"
 ],
 "start": [
  -480,
  233
 ],
 "yaw": 2.28,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "캠퍼스 산책러",
   "Campus Stroller"
  ],
  [
   5,
   "지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "분수대 벤치 단골",
   "Fountain Bench Regular"
  ],
  [
   12,
   "도서관 단골",
   "Library Regular"
  ],
  [
   16,
   "연구실 야행성",
   "Lab Night Owl"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   22,
   "승달산 바람 맞은 사람",
   "Seungdalsan Wind Rider"
  ],
  [
   25,
   "캠퍼스 안내자",
   "Campus Guide"
  ],
  [
   30,
   "목포대 전설",
   "MNU Legend"
  ]
 ],
 "quests": [
  {
   "id": "museum",
   "t": [
    "박물관 찾아가기",
    "Find the university museum"
   ],
   "rx": "박물관",
   "goal": 1,
   "xp": 60
  },
  {
   "id": "eng",
   "t": [
    "공과대학 3호관 들르기",
    "Drop by Engineering Bldg 3"
   ],
   "rx": "공과대학",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "lecture",
   "t": [
    "강의동 다섯 곳 둘러보기",
    "Tour five lecture halls"
   ],
   "kind": "lecture",
   "goal": 5,
   "xp": 100
  },
  {
   "id": "dorm",
   "t": [
    "생활관 세 곳 둘러보기",
    "Tour three dorms"
   ],
   "kind": "dorm",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "pharm",
   "t": [
    "약학대학 들르기",
    "Drop by the College of Pharmacy"
   ],
   "rx": "약학대학",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "lib",
   "t": [
    "도서관 찾아가기",
    "Visit the library"
   ],
   "kind": "library",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "club",
   "t": [
    "학생회관과 체육관 찾기",
    "Find the Student Union and the Gymnasium"
   ],
   "kind": "club",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "labs",
   "t": [
    "연구동 3곳 들여다보기",
    "Peek into 3 research buildings"
   ],
   "kind": "lab",
   "goal": 3,
   "xp": 90
  }
 ],
 "testBuilding": "생활과학대학"
};
document.documentElement.style.setProperty("--c1", "#0d398f");
document.documentElement.style.setProperty("--c2", "#139383");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#0d398f",
  "accent": "#139383"
 },
 "mascot": {
  "kind": "blob",
  "hat": "horn",
  "body": "#139383",
  "accent": "#ffd54a",
  "name": [
   "목깨비",
   "Mokkaebi"
  ],
  "about": [
   "목깨비는 도서관 책이 학생들과 지식을 나누고 싶어 변한 도깨비예요. 지식의 별 별가와 바닷물 항아리를 데리고 다녀요.",
   "Mokkaebi is a dokkaebi that started life as a library book and changed form to share knowledge, traveling with Byeolga the star and a jar of seawater."
  ],
  "source": "https://www.mokpo.ac.kr/www/2070/subview.do",
  "emoji": "👹"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [-600, 264], "name": ["목포대학교 정문", "MNU Main Gate"], "plate": ["국립목포대학교", "MOKPO NATIONAL UNIVERSITY"], "about": ["회전교차로 옆 입구에 밝은 회색 화강석 탑이 두 개씩 붙어 서 있고 흰 띠판에 학교 이름이 있어요. 진입 차로 위에는 둥근 금속 차양이 덮여 있어요.", "By the roundabout, light grey granite towers stand in pairs with the name on a white band, and curved metal canopies cover the entry lanes."], "w": 12, "parts": [{"t": "box", "s": [2, 11, 2], "p": [9, 5.5, 0], "c": "#c3c2bd", "m": 1}, {"t": "box", "s": [2, 9, 2], "p": [11.1, 4.5, 0], "c": "#b5b4af", "m": 1}, {"t": "box", "s": [4.7, 0.9, 2.3], "p": [10.05, 5.2, 0], "c": "#ecebe6", "m": 1}, {"t": "plate", "s": [4, 0.6], "p": [10.05, 5.2, 1.17], "m": 1, "bg": "#ecebe6", "fg": "#1e3a6a"}, {"t": "arc", "s": [3.4, 0.15, 6, 140], "p": [3.6, 3.8, 0], "c": "#b9bfc4", "m": 1}, {"t": "cyl", "s": [0.12, 0.12, 3.8, 6], "p": [0.9, 1.9, -2.7], "c": "#8a9096", "m": 1, "rep": [2, 5.4, 0, 0]}, {"t": "cyl", "s": [0.12, 0.12, 3.8, 6], "p": [0.9, 1.9, 2.7], "c": "#8a9096", "m": 1, "rep": [2, 5.4, 0, 0]}]},
 {"id": "fountain", "kind": "fountain", "at": [-230.2, -25.5], "name": ["분수대", "Fountain"], "about": ["연못 가운데 분수대. 쉬는 시간에 한 바퀴 돌기 좋아요.", "The fountain in the pond, nice for a lap between classes."], "r": 4},
 {"id": "mascot", "kind": "animal", "at": [-420, 200]}
];

/* 교내 셔틀(공용 school-routes.js): loop는 campus-traffic.js 의 고리 이름, stops는 [id, 한국어, English, 건물 이름, 건물이 없을 때 [x, z], 길에서 물러설 거리] */
window.SCHOOL.shuttle = Object.assign({ name: ["교내 순환 셔틀", "Campus loop shuttle"], loop: "olev", stops: [
    ["gate", "정문", "Main Gate", null, [-430, 250], 3.5],
    ["lib", "도서관", "Library", "도서관", null, 3.5],
    ["museum", "박물관", "Museum", "목포대학교박물관", null, 3.5],
    ["lawn", "잔디 광장", "The Lawn", null, [-140, 15], 3.5],
    ["mid", "가운데 강의동", "Central Halls", null, [-75, -150], 3.5],
    ["eng", "공과대학 3호관", "Engineering Bldg 3", "공과대학 3호관(B20)", null, 3.5],
    ["human", "생활과학대학", "Human Ecology", "생활과학대학", null, 3.5]
  ] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["낙지비빔밥", "Octopus bibimbap", "🐙", 1.16, 140], ["민어탕", "Croaker soup", "🍲", 1.12, 190]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 공개 자료(학교 누리집, 위키백과, 아시아경제 2021 지식정보센터 리모델링 기사)에서 외벽 재료 묘사는 찾지 못함. 도림캠퍼스는 90년대 이전 건물이 많아 콘크리트와 벽돌을 섞고, 리모델링한 도서관과 새 기념관만 이름으로 정함 로드뷰(2026-12-04): 공과대학 1호관은 짙은 밤색 벽돌 5층에 층마다 흰 콘크리트 띠, 세로 유리 계단창.
window.SCHOOL.facades = { mix: {brick:.6, ribbon:.25, stone:.08, glass:.07}, names: [["^도서관$","glass"], ["70주년기념관|대외협력관","glass"], ["목포대학교박물관","stone"], ["약학대학","glass"], ["학생회관|교수회관","ribbon"], ["부속공장|체육관|스포츠센터","ribbon"], ["^강의동","ribbon"]], tint: {brick:"#ffffff"}, brick: "#6f4c3e" };
