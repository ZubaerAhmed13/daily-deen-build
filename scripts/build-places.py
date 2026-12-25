"""Build the offline GeoNames catalogue: python scripts/build-places.py cities15000.zip admin1CodesASCII.txt.
Sources: https://download.geonames.org/export/dump/ (CC BY 4.0).
Only selected fields are retained; rows are sorted by population. No online API is used by the app.
"""
import sys, zipfile, json, hashlib
from pathlib import Path
archive = Path(sys.argv[1])
regions = {r[0]: r[1] for line in Path(sys.argv[2]).read_text().splitlines() if (r := line.split('\t')) and len(r) >= 2}
rows = []
for line in zipfile.ZipFile(archive).read('cities15000.txt').decode().splitlines():
    r = line.split('\t')
    if not r[17] or not r[8]:
        raise ValueError(f'Missing timezone/country: {r[0]}')
    rows.append([int(r[0]), r[1], r[2], r[3], r[8], regions.get(r[8]+'.'+r[10], r[10]), float(r[4]), float(r[5]), r[17], int(r[14])])
rows.sort(key=lambda r: (-r[9], r[0]))
output = {'version': 1, 'snapshot': '2026-10-21', 'source': 'https://download.geonames.org/export/dump/cities15000.zip', 'archiveSha256': hashlib.sha256(archive.read_bytes()).hexdigest(), 'rows': rows}
Path('public/places/cities.json').write_text(json.dumps(output, ensure_ascii=False, separators=(',', ':'))+'\n')
print(f'{len(rows)} places across {len(set(r[4] for r in rows))} countries/territories')
