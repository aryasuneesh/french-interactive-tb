"""Generate neural-voice mp3s for Parcours B1 lessons.

Usage:  pip install edge-tts
        python tools/gen_b1_audio.py            # all lessons, skips clips that exist
        python tools/gen_b1_audio.py b01d1      # one lesson
        python tools/gen_b1_audio.py --selftest

Each lesson file is `FTB.b1.register(<strict JSON>);`. Every French string that the
player speaks becomes assets/b1audio/<fnv1a(voice|text)>.mp3. The browser computes the
same hash (src/ui/b1.js clipUrl), so no manifest is needed; missing clips fall back to
device TTS. Speed variants (slow/fast) are done in the browser with playbackRate.
"""
import asyncio, json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
LESSONS = ROOT / 'content' / 'b1' / 'lessons'
OUT = ROOT / 'assets' / 'b1audio'
NARRATOR = 'fr-FR-VivienneMultilingualNeural'  # must match NARRATOR in src/ui/b1.js


def fnv1a(s: str) -> str:
    h = 0x811C9DC5
    for b in s.encode('utf-8'):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return f'{h:08x}'


def load(path):
    src = path.read_text(encoding='utf-8')
    return json.loads(src[src.index('(') + 1: src.rindex(')')])


def clips(lesson):
    """(voice, text) pairs the player can request. Keep in sync with src/ui/b1.js."""
    voices = lesson.get('voices', {})
    who = lambda w: voices.get(w, NARRATOR)
    out = set()
    for line in lesson['dialogue']['lines']:
        out.add((who(line['who']), line['fr']))
    for d in lesson.get('decode', []):
        out.add((who(d.get('who', 'A')), d['fr']))
    for c in lesson.get('core', []):
        out.add((NARRATOR, c['fr']))
        for b in c.get('build', []):
            out.add((NARRATOR, b))
    for v in lesson.get('vocab', []):
        out.add((NARRATOR, v['fr']))
    if lesson.get('speak', {}).get('model'):
        out.add((NARRATOR, lesson['speak']['model']))
    return out


async def gen(voice, text, sem):
    import edge_tts
    dest = OUT / f'{fnv1a(voice + "|" + text)}.mp3'
    if dest.exists():
        return 0
    async with sem:
        for attempt in range(3):
            try:
                await edge_tts.Communicate(text, voice).save(str(dest))
                return 1
            except Exception as e:  # network hiccups: retry, then report
                if attempt == 2:
                    print('FAIL', voice, text[:50], e)
                    dest.unlink(missing_ok=True)
                await asyncio.sleep(2)
    return 0


async def main(ids):
    OUT.mkdir(parents=True, exist_ok=True)
    files = sorted(LESSONS.glob('b*.js'))
    if ids:
        files = [f for f in files if f.stem in ids]
    todo = set()
    for f in files:
        todo |= clips(load(f))
    sem = asyncio.Semaphore(3)  # 6 triggered connection drops from the TTS endpoint
    made = sum(await asyncio.gather(*(gen(v, t, sem) for v, t in todo)))
    print(f'{len(files)} lessons, {len(todo)} clips, {made} generated')


if __name__ == '__main__':
    if '--selftest' in sys.argv:
        assert fnv1a('') == '811c9dc5' and fnv1a('a') == 'e40c292c', 'fnv1a broken'
        print('ok', fnv1a('fr-FR-DeniseNeural|Bonjour !'))
    else:
        asyncio.run(main(sys.argv[1:]))
