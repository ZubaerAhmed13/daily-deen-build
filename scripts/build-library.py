"""Rebuild the offline corpus from pinned official sources. Python stdlib only.
Usage: python scripts/build-library.py [--source-dir /tmp]
Without --source-dir, sources are downloaded into a temporary directory.
"""
import argparse
import hashlib
import json
import pathlib
import tempfile
import urllib.request
import xml.etree.ElementTree as ET

SOURCES = {
    'tanzil-uthmani.txt': ('https://tanzil.net/pub/download/index.php?quranType=uthmani&outType=txt-2&marks=true&sajdah=true&tatweel=true&agree=true', '6933e133dd56db778c801bf738848454e43648105a151e8d84d86a7cae39ec5f'),
    'pickthall.txt': ('https://tanzil.net/trans/en.pickthall', '4aabbfa9d96796f5a6b0217d2c39dce1a3084f772bf6f2650e37082a774e3cc7'),
    'metadata.xml': ('https://tanzil.net/res/text/metadata/quran-data.xml', '8867c1d88191472adec9db694b3cd9f135b1a2ef580574d32cf888dcb22c5c7a'),
    'amiri.ttf': ('https://fonts.gstatic.com/s/amiriquran/v19/_Xmo-Hk0rD6DbUL4_vH8Zq5t.ttf', 'dd11ed7dad6e426e67c4e0cbfd42d2f8469bf60e4eaab739ed0b674486348cf9'),
    'amiri-OFL.txt': ('https://raw.githubusercontent.com/google/fonts/main/ofl/amiriquran/OFL.txt', 'b32e3b24e2a943b8acbf6ab8d5499bfed737d5176091b7341a8c1e7fbcdeb0fa'),
}
CANONICAL = {'arabic': '76781116345a687997d203ae154d64ceae9d06722139cd0e454c0d446f6da1d8', 'english': '90ddb6827a2ea65392abe9f815552f2b84f20fe23f938a3fad03d8dae9566774'}
def sha(data): return hashlib.sha256(data).hexdigest()
def build(source_dir):
    raw = {}
    for name, (url, expected) in SOURCES.items():
        path = source_dir / ('islamic-' + name)
        if not path.exists():
            with urllib.request.urlopen(url, timeout=30) as response:
                path.write_bytes(response.read())
        raw[name] = path.read_bytes()
        if sha(raw[name]) != expected:
            raise ValueError(f'Source changed: {name}; review before updating pinned hashes')
    def verses(name):
        return [line.split('|', 2) for line in raw[name].decode('utf-8').splitlines() if line and line[0].isdigit()]
    arabic, english = verses('tanzil-uthmani.txt'), verses('pickthall.txt')
    if len(arabic) != 6236 or len(english) != 6236: raise ValueError('Incomplete Quran')
    for language, rows in [('arabic', arabic), ('english', english)]:
        if sha(('\n'.join('|'.join(row) for row in rows) + '\n').encode()) != CANONICAL[language]: raise ValueError('Verse payload changed')
    rows = []
    for ar, en in zip(arabic, english):
        if ar[:2] != en[:2]: raise ValueError('Unaligned verse')
        rows.append([int(ar[0]), int(ar[1]), ar[2], en[2]])
    surahs = [dict(id=int(s.attrib['index']), count=int(s.attrib['ayas']), arabic=s.attrib['name'], name=s.attrib['tname'], meaning=s.attrib['ename']) for s in ET.fromstring(raw['metadata.xml']).find('suras')]
    if len(surahs) != 114 or sum(s['count'] for s in surahs) != 6236: raise ValueError('Invalid metadata')
    notice = raw['tanzil-uthmani.txt'].decode().split('#====================================================================')[1].strip()
    translation_terms = 'Pickthall English translation of meanings, via Tanzil.net. The Tanzil translation repository permits non-commercial use only. Commercial use requires necessary translator/publisher permission. https://tanzil.net/trans/'
    corpus = dict(version=1, copyright=notice, translationTerms=translation_terms, surahs=surahs, verses=rows)
    output = pathlib.Path(__file__).resolve().parents[1] / 'public' / 'content'
    output.mkdir(parents=True, exist_ok=True)
    data = (json.dumps(corpus, ensure_ascii=False, separators=(',', ':')) + '\n').encode()
    (output/'quran.json').write_bytes(data)
    (output/'AmiriQuran.ttf').write_bytes(raw['amiri.ttf'])
    (output/'OFL.txt').write_bytes(raw['amiri-OFL.txt'])
    (output/'NOTICES.txt').write_text(notice + '\n\n' + translation_terms + '\n\nArabic Uthmani 1.1: https://tanzil.net/\nMetadata: Tanzil Project, CC-BY.\nAmiri Quran: SIL Open Font License, see OFL.txt.\n', encoding='utf-8')
    manifest = dict(retrieved='2026-10-21', arabic=dict(name='Tanzil Uthmani 1.1', canonicalSha256=CANONICAL['arabic']), english=dict(name='Pickthall', canonicalSha256=CANONICAL['english'], terms='Non-commercial use only'), sources=[dict(file=name,url=url,sha256=h) for name,(url,h) in SOURCES.items()], corpusSha256=sha(data), verses=6236, surahs=114)
    (output/'sources.json').write_text(json.dumps(manifest, indent=2)+'\n')
    print(json.dumps(dict(bytes=len(data), sha256=sha(data), verses=len(rows), surahs=len(surahs))))

if __name__ == '__main__':
    parser=argparse.ArgumentParser(); parser.add_argument('--source-dir', type=pathlib.Path); args=parser.parse_args()
    if args.source_dir: build(args.source_dir)
    else:
        with tempfile.TemporaryDirectory() as path: build(pathlib.Path(path))
