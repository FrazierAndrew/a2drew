"""Refresh atlas geometry, statistics and drive times.
Run from the repository root with Python 3.10+ and Pillow.
Pass a cache directory as the first argument; terrain tiles are reused.
"""
from pathlib import Path
import sys, tempfile
cache = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(tempfile.gettempdir()) / 'heber-atlas-data'
cache.mkdir(parents=True, exist_ok=True)
from urllib.request import urlopen
from urllib.parse import urlencode
from pathlib import Path
import json, concurrent.futures

def query(layer):
    rows = []
    while True:
        args = dict(f='geojson', where='1=1', geometry='-111.64,40.36,-110.84,40.78', geometryType='esriGeometryEnvelope', spatialRel='esriSpatialRelIntersects', inSR=4326, outSR=4326, outFields='*', geometryPrecision=5, resultOffset=len(rows), resultRecordCount=700, orderByFields='OBJECTID')
        u = 'https://services1.arcgis.com/99lidPhWCzftIe9K/ArcGIS/rest/services/' + layer + '/FeatureServer/0/query?' + urlencode(args)
        data = json.load(urlopen(u, timeout=60))
        batch = data['features']
        rows += batch
        if len(batch) < 700:
            break
    (cache / (layer + '.json')).write_text(json.dumps(rows))
    print(layer, len(rows), flush=True)
with concurrent.futures.ThreadPoolExecutor() as pool:
    list(pool.map(query, ['TrailsAndPathways', 'UtahTrailheads']))
import csv, json, math, collections, heapq, re, sys
from pathlib import Path
from itertools import pairwise
read = lambda s: json.loads((cache / s).read_text())
heads = {r['properties']['PrimaryName']: r for r in read('UtahTrailheads.json')}
trails = read('TrailsAndPathways.json')
distance = lambda a, b: math.hypot((a[0] - b[0]) * 84500, (a[1] - b[1]) * 111100)
routes = []
for row in csv.DictReader(open('scripts/trails/routes.tsv'), delimiter='\t'):
    name, head, cor, mi, region, note = [row[k] for k in ('name', 'head', 'corridor', 'mi', 'region', 'note')]
    h = heads[head]
    pt = h['geometry']['coordinates']
    graph = collections.defaultdict(dict)
    allowed = {n.lower() for n in cor.split('|')}
    for f in trails:
        p = f['properties']
        if p['Status'] != 'EXISTING' or p['DesignatedUses'] not in ('Pedestrian', 'Multiuse') or (p['PrimaryName'] or '').lower() not in allowed:
            continue
        lines = f['geometry']['coordinates']
        for line in lines if f['geometry']['type'] == 'MultiLineString' else [lines]:
            for a, b in pairwise(map(tuple, line)):
                if a != b:
                    graph[a][b] = graph[b][a] = (distance(a, b), p['OBJECTID'], p['SurfaceType'], p['PrimaryName'])
    start = min(graph, key=lambda k: distance(pt, k))
    limit = float(mi) * 1609.344 / 2
    costs = {start: 0}
    parents = {}
    queue = [(0, start)]
    while queue:
        cost, n = heapq.heappop(queue)
        if cost != costs[n]:
            continue
        for k, (length, *_) in graph[n].items():
            if cost + length < costs.get(k, math.inf):
                costs[k] = cost + length
                parents[k] = n
                heapq.heappush(queue, (cost + length, k))
    end = min(costs, key=lambda k: abs(costs[k] - limit))
    path = [end]
    while path[-1] != start:
        path.append(parents[path[-1]])
    path.reverse()
    edges = [graph[a][b] for a, b in pairwise(path)]
    shape = 'Out and back'
    if head == 'Dutch Canyon' and name.startswith('Cottontail'):
        js = Path('public/manual/maps/routes.js').read_text()
        manual = json.JSONDecoder().raw_decode(js.split('window.RUN_PATHS = ')[1])[0]
        path = [(lng, lat) for lat, lng in manual['dutch']]
        shape = 'Loop'
    else:
        path += path[-2::-1]
    print(name, round(sum((distance(a, b) for a, b in pairwise(path))) / 1609, 1), int(distance(pt, start)))
    routes.append(dict(name=name, head=head, region=region, note=note, shape=shape, parking=pt, xy=path, segments=sorted(set((e[1] for e in edges))), surface='Mixed' if len(set((e[2] for e in edges))) > 1 else edges[0][2], via=list(dict.fromkeys((e[3] for e in edges)))))
(cache / 'paths.json').write_text(json.dumps(routes))
import json, math, io, statistics, concurrent.futures, urllib.request, urllib.parse
from pathlib import Path
from PIL import Image
from itertools import pairwise
base = cache
routes = json.loads((base / 'paths.json').read_text())
out = Path('public/trails')

def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'A2DrewTrailGuide/1.0 (https://a2drew.com/trails/)'}), timeout=25).read()

def pixels(lon, lat):
    n = 256 * 4096
    return ((lon + 180) / 360 * n, (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) * n / 2)

def tile(key):
    x, y = key
    file = base / f'{x}-{y}.png'
    if not file.exists():
        file.write_bytes(get(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/12/{x}/{y}.png'))
    return (key, Image.open(file).convert('RGB'))
ps = [pixels(*p) for r in routes for p in r['xy']]
with concurrent.futures.ThreadPoolExecutor(8) as pool:
    tiles = dict(pool.map(tile, {(int(x) // 256, int(y) // 256) for x, y in ps}))

def height(p):
    x, y = pixels(*p)
    R, G, B = tiles[int(x) // 256, int(y) // 256].getpixel((int(x) % 256, int(y) % 256))
    return (R * 256 + G + B / 256 - 32768) * 3.28084
for r in routes:
    path = r.pop('xy')
    cum = 0
    profile = []
    last = -1000
    for i, p in enumerate(path):
        if i:
            cum += math.hypot((p[0] - path[i - 1][0]) * 84500, (p[1] - path[i - 1][1]) * 111100)
        if cum - last >= 65 or i == len(path) - 1:
            profile.append([round(cum / 1609.344, 3), round(height(p))])
            last = cum
    elevations = [z for m, z in profile]
    for i, row in enumerate(profile):
        row[1] = round(statistics.median(elevations[max(0, i - 1):i + 2]))
    r.update(miles=round(cum / 1609.344, 1), gain=round(sum((max(0, b[1] - a[1]) for a, b in pairwise(profile))) / 10) * 10, profile=profile, path=[[p[1], p[0]] for p in path], parking=r['parking'][::-1])
coords = ';'.join((','.join(map(str, p)) for p in [[-111.4133, 40.507]] + [r['parking'][::-1] for r in routes]))
url = 'https://router.project-osrm.org/table/v1/driving/' + coords + '?sources=0&annotations=duration'
drive = json.loads(get(url))
for r, t, point in zip(routes, drive['durations'][0][1:], drive['destinations'][1:]):
    r['drive'] = round(t / 60 / 5) * 5 if t and point['distance'] < 600 else None
    print(r['name'], r['drive'], r['miles'], r['gain'])
(out / 'routes.json').write_text(json.dumps(routes, separators=(',', ':'), ensure_ascii=False))
