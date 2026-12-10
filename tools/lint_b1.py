"""Mechanical checks for B1 lesson files. Usage: python tools/lint_b1.py [weekNN ...]
Catches structural slips and common French errors; it does not replace reading the content."""
import re, sys, pathlib
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from gen_b1_audio import load

# (pattern, message) — French error patterns, case-insensitive, searched in every French string
ERRORS = [
    (r"\bsi (?:j'|tu |il |elle |on |nous |vous |ils |elles )\w+(?:rais|rait|rions|riez|raient)\b", "si + conditionnel"),
    (r"\bmême s'(?:il|ils) (?:pleuve|soit|soient|ait|aient|fasse|puisse)\b", "même si + subjonctif"),
    (r"\bbien qu'(?:il|elle|on) (?:pleut|est|a|fait|peut|va)\b", "bien que + indicatif"),
    (r"\bpas\b[^.!?]*\bpour personne\b", "pas ... personne (double negation)"),
    (r"\bj'ai (?:allé|venu|parti|arrivé|resté|tombé|né|mort)\b", "avoir with être-verb"),
    (r"\bdont [^.!?]* de (?:lui|elle|ça|cela)\b", "dont + redundant de"),
    (r"\bje suis \d+ ans\b", "je suis N ans"),
    (r"\bplus bon\b", "plus bon"),
    (r"(?:^|[.!?] )Car\b", "sentence starts with Car"),
    (r"\ben \w+ besoin d'au moins\b", "en + besoin de (double de)"),
]

def strings(d):
    for l in d["dialogue"]["lines"]: yield "dialogue", l["fr"]
    for c in d["core"]: yield "core", c["fr"]
    yield "model", d["speak"]["model"]

# intentional errors shown for correction (error-clinic lessons)
ALLOW = {"Mon article fait cent soixante-huit mots, donc c'est bon. J'ai répété « aussi » trois fois : je vais mettre « de plus » et « en outre ». Erreur un : j'ai écrit « pour que les enfants peuvent », il faut « pour que les enfants puissent ». Erreur deux : « les réparations sont gratuit », il faut « gratuites ». Erreur trois : « si on apprendrait », il faut « si on apprenait ». Et j'ai écrit « des choses cassées » : je vais dire « des objets cassés ». Je me mettrais seize sur vingt-cinq. La prochaine fois, je relirai les accords et les modes.",
         "Ce week-end, j'ai allé au cinéma avec mes amis.",
         "J'espère qu'il sera content. Et si j'aurais plus de temps, je réviserais tous les jours."}

def lint(path):
    d = load(path); out = []
    for c in d["core"]:
        if c.get("build") and c["build"][-1] != c["fr"]:
            out.append(f"core build end != fr: {c['fr']}")
    frs = [c["fr"] for c in d["core"]]
    if len(set(frs)) != len(frs): out.append("duplicate core fr")
    for g in d["gist"]:
        if not 0 <= g["answer"] < len(g["options"]): out.append(f"gist index: {g['q']}")
    for p in d["practice"]:
        ans = p["answer"] if isinstance(p["answer"], list) else [p["answer"]]
        hint = re.findall(r"\(([^)]*)\)", p["q"])
        if any(re.search(r"(?<!\w)" + re.escape(a.strip().lower()) + r"(?!\w)", h.lower()) for a in ans for h in hint if len(a.strip()) > 2 and " / " not in h):
            out.append(f"practice hint gives answer: {p['q']}")
        if "___" not in p["q"] and " / " not in p["q"] and not p["q"].startswith(("Write", "Hear")): out.append(f"practice has no blank: {p['q']}")
    seen = set()
    for where, s in strings(d):
        if s in seen or s in ALLOW: continue
        seen.add(s)
        for pat, msg in ERRORS:
            for m in re.finditer(pat, s, re.I):
                # indirect question (demander si / savoir si) legitimately takes the conditional
                if msg == "si + conditionnel" and re.search(r"(demand|savoir|sais|sait|savais|savait)\w*\s+$", s[max(0, m.start() - 20):m.start()], re.I):
                    continue
                out.append(f"{msg}: [{where}] {s}")
                break
    return out

if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    root = pathlib.Path(__file__).parent.parent / "content/b1/lessons"
    weeks = sys.argv[1:]
    files = sorted(f for f in root.glob("b??d?.js") if not weeks or f.name[1:3] in weeks)
    bad = 0
    for f in files:
        for msg in lint(f):
            print(f"{f.name}: {msg}"); bad += 1
    print(f"{len(files)} files, {bad} issues")
    sys.exit(1 if bad else 0)
