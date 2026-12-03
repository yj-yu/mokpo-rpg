"""OSM에 이름이 없는 캠퍼스 안 건물에 임시 이름(강의동 1, 생활관 2 …)을 붙인다. build_campus.py 다음에 돌린다.
python3 tools/name_generic.py
목포대 도림캠퍼스는 OSM 건물 이름이 거의 비어 있어 퀘스트와 건물 카드가 돌도록 종류별 번호를 단다(북쪽에서 남쪽 순서).
진짜 이름을 확인하면 OSM에 넣거나 site.json overrides 에 osm id 로 적는다(overrides_osm). 붙인 건물은 gen: 1."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(ROOT, 'campus.json'); CFG = json.load(open(os.path.join(ROOT, 'tools', 'site.json')))
D = json.load(open(P))
LABEL = {'lecture': ('강의동', 'Lecture Hall'), 'dorm': ('생활관', 'Dorm'), 'lab': ('연구동', 'Research Building'), 'food': ('식당', 'Dining Hall'),
         'library': ('도서관', 'Library'), 'club': ('학생 시설', 'Student Facility'), 'admin': ('행정동', 'Admin Building')}
OVO = CFG.get('overrides_osm', {})
for b in D['b']:
    o = OVO.get(str(b.get('osm')))
    if o: b.update(o); b['hs'] = 'override'
todo = sorted([b for b in D['b'] if b.get('in') and not b.get('n') and not b.get('d')], key=lambda b: (b['c'][1], b['c'][0]))
cnt = {}
for b in todo:
    ko, en = LABEL.get(b['k'], ('건물', 'Building'))
    cnt[b['k']] = cnt.get(b['k'], 0) + 1
    b['n'] = f'{ko} {cnt[b["k"]]}'; b['en'] = f'{en} {cnt[b["k"]]}'; b['gen'] = 1
s = json.dumps(D, ensure_ascii=False, separators=(',', ':'))
open(P, 'w').write(s); print('named', len(todo), cnt)
