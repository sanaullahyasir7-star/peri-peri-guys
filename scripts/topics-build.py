#!/usr/bin/env python3
"""Writes new/topics.js: the search pages (/food/..., /drinks/..., /tags/...) that the current
site has, rebuilt with real dishes, real guest reviews and plain answers.
Content lives in src/topics.json; guest reviews in docs/guest-reviews.json."""
import json, os, re
ROOT = os.path.join(os.path.dirname(__file__), '..')
topics = json.load(open(os.path.join(ROOT, 'src/topics.json')))
reviews = json.load(open(os.path.join(ROOT, 'docs/guest-reviews.json')))
def short(r, n=260):
    if len(r) <= n: return r
    cut = max(r.rfind(x, 0, n) for x in '.!?')
    return r[:cut + 1] if cut > 80 else r[:n].rsplit(' ', 1)[0] + '…'
used = sorted({i for t in topics.values() for i in t['reviews']})
js = 'window.PPG_TOPICS=' + json.dumps({'topics': topics, 'reviews': {i: short(reviews[i]) for i in used}}, ensure_ascii=False, separators=(',', ':')) + ';\n'
open(os.path.join(ROOT, 'new/topics.js'), 'w').write(js)
print(len(topics), 'topics,', len(js) // 1024, 'KB')
