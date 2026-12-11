#!/usr/bin/env python3
"""Turns the current periperiguys.com menu (docs/owner-menu.json, exported from Owner.com)
into the clean menu the new site uses: the MENU block inside new/app.js.

    python3 scripts/menu-import.py [folder-with-downloaded-photos]

With a photo folder it also writes new/img/m/<key>-400.webp and -800.webp.
Names are tidied for display; prices and options are kept exactly as Owner has them.
At the Square switch, this file is replaced by an import from Square's catalog.
"""
import json, re, sys, os

ROOT = os.path.join(os.path.dirname(__file__), '..')
src = json.load(open(os.path.join(ROOT, 'docs/owner-menu.json')))
items = {i['id']: i for i in src['items']}
sets = {s['id']: s for s in src['modifierSets']}
mods = {m['id']: m for m in src['modifiers']}

# ---------------------------------------------------------------- categories, in the order guests see them
CATS = [  # key, display name, Owner sections that fill it
    ('chicken', 'Peri-Chicken', ['On-the-Bone']),
    ('boneless', 'Boneless & Tenders', ['Boneless Chicken']),
    ('wings', 'Peri-Wings', ['Wings']),
    ('platters', 'Sharing Platters', ['Sharing Platters']),
    ('combos', 'Combos', ['1/2 Peri-Chicken Combo', 'Platter for 2 (Whole Chicken + Any 2 Sides)', '5pc Peri-Wings COMBO', 'Peri-Chicken Sandwich COMBO Meal',
                          'Chicken Thigh Skewer Combo', '3PC Boneless Tender Combo', 'Falafel Sandwich Combo', '6 Nuggets Combo Meal']),
    ('sandwiches', 'Chicken Sandwiches', ['Chicken Sandwiches']),
    ('burgers', 'Grass-Fed Burgers', ['Cheeseburgers & Smash (Grass-Fed)']),
    ('bowls', 'Bowls & Salads', ['Salads & Bowls']),
    ('appetizers', 'Appetizers', ['Appetizers']),
    ('sides', 'Sides', ['Regular Sides']),
    ('largesides', 'Large Sides', ['Large Sides']),
    ('kids', 'Kids Meals', ['Kids Meals (Comes with Any Side & Apple Juice)']),
    ('shakes', 'Milkshakes', ['Milkshakes']),
    ('desserts', 'Desserts', ['Desserts']),
    ('drinks', 'Drinks', ['Drinks']),
    ('extras', 'Extras & Sauces', ['Extras', 'Sauces']),
]

# ---------------------------------------------------------------- tidy display names (Owner name -> site name); ids kept stable for bags and links
NAMES = {
    'Peri-Chicken Platter-New!!': 'Peri-Chicken Rice Platter', '1/4 Chicken': '1/4 Peri-Chicken', '1/2 Chicken': '1/2 Peri-Chicken', 'Whole Chicken': 'Whole Peri-Chicken',
    'Platter for 2 - (Whole Chicken 8 Pieces + Any 2 Sides)': 'Platter for 2', 'Single Breast (1pc)': 'Breast (1 pc)', 'Drumstick (1pc)': 'Drumstick (1 pc)', 'Wing (1 pc)': 'Wing (1 pc)', 'Thigh (1pc)': 'Thigh (1 pc)',
    'Two Chicken Thigh Skewers (4thighs) Boneless': 'Chicken Thigh Skewers', 'Butterfly Chicken with Crispy Skin Boneless': 'Butterfly Chicken Breast',
    '3pc Peri-Crispy Tenders': '3 Peri-Crispy Tenders', '6pc Peri- Crispy Tenders Fried': '6 Peri-Crispy Tenders',
    'New!! Grilled Peri- Naked Tenders 3 pc': '3 Grilled Naked Tenders', 'New!! Grilled Peri- Naked Tenders 6 pc': '6 Grilled Naked Tenders',
    '20 x Peri-Wings': '20 Peri-Wings', 'Platter 4- (2 Whole Chickens + 4 Sides)': 'Platter for 4', 'Platter 6-8 PPL (3 Whole Chickens+20 Wings+6 Sides)': 'Platter for 6–8',
    'Cheeseburger Grassfed': 'Grass-Fed Cheeseburger', 'Mountain Burger Grass Fed': 'Mountain Burger', 'New!! Peri-Smash Burger': 'Peri-Smash Burger',
    'New!! Peri-Smash Mountain Burger': 'Peri-Smash Mountain Burger', 'Triple Beef Burger (3 Patties Grass Fed)': 'Triple Beef Burger',
    'Crispy Chicken Avocado Salad Bowl Fried': 'Crispy Chicken Avocado Bowl', 'Avocado Chicken Salad Bowl Grilled': 'Avocado Chicken Salad Bowl',
    'Avocado Falafel Bowl Salad (Vegan)': 'Avocado Falafel Bowl (Vegan)', 'Not Your Mamma’s Coleslaw': 'Not Your Mamma’s Coleslaw', 'Not your Mamma’s Coleslaw': 'Not Your Mamma’s Coleslaw',
    'Corn on Cob': 'Corn on the Cob', 'Corn on the cob (2pcs)': 'Corn on the Cob', 'Creamy Garlic Mash Potato': 'Creamy Garlic Mashed Potato',
    'Add Cheese (Slice of American Cheese)': 'American Cheese Slice', 'Add Avocado': 'Avocado', 'Add Turkey Bacon': 'Turkey Bacon', 'Add Chicken Breast 5oz Boneless': 'Chicken Breast (5 oz)',
    'Add Grass Fed 3oz Beef Patty': 'Grass-Fed Beef Patty (3 oz)', 'Extra Falafel x 3': '3 Falafel', 'Mild on Side': 'Mild Sauce', 'Hot on Side': 'Hot Sauce', 'Very Hot on Side': 'Very Hot Sauce',
    'Lemon & Herb on Side': 'Lemon & Herb Sauce', 'Mango & Lime on Side': 'Mango & Lime Sauce', 'Peri-Mayo on Side': 'Peri-Mayo', '5 for $2.50- Please Select 5 Only': 'Any 5 Sauces',
    '1/2 On-The-Bone Peri-Chicken COMBO': '1/2 Peri-Chicken Combo', 'Platter for 2': 'Platter for 2 Combo', '5 Peri-Wings COMBO': '5 Peri-Wings Combo',
    'Peri-Chicken Sandwich COMBO': 'Peri-Chicken Sandwich Combo', 'Two Chicken Thigh Skewers (4thighs)': 'Chicken Thigh Skewers Combo', '3pc Peri-Tenders Fried': '3 Peri-Crispy Tenders Combo',
    'Falafel Sandwich COMBO': 'Falafel Sandwich Combo', 'Vanilla': 'Vanilla Deluxe', 'Nutella': 'Nutella Shake', 'Ferrero Rocher Shake': 'Ferrero Rocher Shake', 'Oreos': 'Oreo Shake',
    'Chocolate': 'Chocolate Shake', 'Strawberry': 'Strawberry Shake', 'Additional Topping': 'Extra Shake Topping', 'Home Baked Choc Chip Thin Cookies 4pcs': 'Chocolate Chip Cookies (4)',
    'Cheeseburger Meal': 'Kids Cheeseburger Meal', 'Pink Lemonade Fresh': 'Fresh Pink Lemonade', 'Fruit Punch Fresh': 'Fresh Fruit Punch', 'Re-Fill Juice': 'Juice Refill',
}
KEEP_IDS = {'2 Whole Chickens BOGO': 'bogo', 'The King Chicken Sandwich': 'king', '20 x Peri-Wings': 'wings', 'Two Chicken Thigh Skewers (4thighs) Boneless': 'skewers',
            '6pc Peri- Crispy Tenders Fried': 'tenders', 'Avocado Chicken Salad Bowl Grilled': 'bowl', 'Platter for 2 - (Whole Chicken 8 Pieces + Any 2 Sides)': 'platter2',
            'Tres Leches': 'tres', 'Vanilla': 'vanilla'}
SECTION_DESC = {'Platter for 2': 'A whole flame-grilled peri-chicken (8 pieces) with any 2 sides.', '6 Nuggets Meal': None}
FIX = [(r'\bthig\b', 'thigh'), (r'\s+', ' '), (r' ,', ','), (r'sooo goood', 'so good')]

def slug(s): return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')
def tidy_desc(d):
    d = (d or '').strip()
    for a, b in FIX: d = re.sub(a, b, d)
    return d[:1].upper() + d[1:] if d else ''

# ---------------------------------------------------------------- option groups: Owner has 164 copies of ~70 sets; we keep one clean copy of each
FLAVOR = {'Lemon & Herb': 0, 'Mango & Lime': 1, 'Mild': 2, 'Hot': 3, 'Very Hot': 4, 'Plain': 5, 'Bingo Them!': 6, 'Peri-Mayo': 7, 'Peri Mayo': 7}
def clean_opt(n):
    n = re.sub(r'^(Chicken|Wings) - ', '', n.strip())
    n = re.sub(r'(?i)\s*(sauce\s*)?on (the )?side$', '', n)
    n = {'House Mac & Cheese': 'Mac & Cheese', 'House Peri-Rice': 'Peri-Rice', 'House Mash': 'Garlic Mash', 'Mash': 'Garlic Mash', 'Mashed Potato': 'Garlic Mash',
         'Creamy Garlic Mash Potato': 'Garlic Mash', 'Not Your Mamma\'s Coleslaw': 'Coleslaw', 'Not your Mamma’s Coleslaw': 'Coleslaw', 'Corn on Cob': 'Corn on the Cob',
         'Bingo them!': 'Bingo Them!', 'Coke can': 'Can of Coke', 'Coke': 'Can of Coke', 'Water Bottle': 'Bottle of Water', 'Mango &Lime': 'Mango & Lime',
         'Peri Mayo': 'Peri-Mayo', 'No Peri-Mayo': 'No Peri-Mayo', 'Add Xtra Tortilla 0.75c': 'Extra tortilla', 'Add Onion': 'Sautéed onions', 'Add Extra Chicken': 'Extra chicken (5 oz)',
         'Wrap in Lettuce!': 'Wrap in lettuce (no bun)', 'Add Whipped Cream': 'Whipped cream', 'No Whipped Cream': 'No whipped cream'}.get(n, n)
    if n.isupper(): n = n.title().replace("'S", "'s")
    if n.startswith('No ') or n.startswith('Light '): n = n[:1] + n[1:].lower().replace('peri-', 'Peri-')
    if n.lower() in ('mild', 'hot', 'very hot'): n = n.title()
    return n
def kind(s, opts):
    n = s['name'].lower()
    if any(mods[m]['modifierSets'] for m in s['modifiers']): return 'combo'
    if 'spice' in n or 'flavor' in n: return 'flavor'
    if 'side' in n and 'sauce' not in n and all(o[0] not in FLAVOR for o in opts): return 'side'
    if 'drink' in n or 'coke' in n or 'water' in n: return 'drink'
    if 'sauce' in n: return 'sauce'
    if n.startswith('no ') or 'no pickles' in n or 'no onion' in n: return 'leave'
    return 'add'
def label(k, s, mx, mn, opts):
    n = s['name']
    wing = 'wing' in n.lower() or any(o[0] == 'Bingo Them!' for o in opts)
    if k == 'flavor' and wing: return 'Choose your wing flavor' if mx == 1 else f'Choose up to {mx} wing flavors'
    if k == 'flavor': return 'Choose your flavor' if mx == 1 else f'Choose up to {mx} flavors' if mn < mx else f'Choose {mx} flavors'
    if k == 'side':
        if 'free' in n.lower() or 'combo' in n.lower(): return 'Choose your free side'
        if mn == mx: return 'Choose a side' if mx == 1 else f'Choose {mx} sides'
        if mn == 0: return re.sub(r'\s*for \$\d+', '', n.replace('Add ', 'Add a ')).replace('1st', 'first').replace('2nd', 'second')
        return f'Choose up to {mx} sides'
    if k == 'drink': return 'Choose your drink' if mn else 'Add a drink'
    if k == 'sauce':
        free = re.search(r'(\d) free', n, re.I)
        if free or 'free' in n.lower(): return f'Free sauce on the side' if (mx or 1) == 1 else f'Free sauces on the side (up to {mx})'
        return 'Extra sauces on the side'
    if k == 'leave': return 'Leave off'
    nl = n.lower()
    if 'dressing' in nl: return 'Dressing on the side'
    if 'whipped' in nl: return 'Whipped cream'
    if '1/4' in nl: return 'Choose your pieces'
    return 'Add-ons'

groups, gkey = {}, {}
def group(sid):
    s = sets[sid]
    opts = [(clean_opt(mods[m]['name']), mods[m]['amount'] / 100, m) for m in s['modifiers']]
    opts = [o for o in opts if o[0] not in ('Extra Sauce x 1', '5 x Sauces')]
    mn, mx = s['min'], s['max'] or len(opts)
    k = kind(s, opts)
    g = {'k': k, 'n': label(k, s, mx, mn, opts), 'min': mn, 'max': mx}
    if k == 'combo':   # Owner: "Make it a combo" -> a side and a drink
        price = 5 if '$5' in s['name'] else 0
        sub = [group(x) for m in s['modifiers'] for x in mods[m]['modifierSets']]
        g.update(n='Make it a combo', min=0, max=1, o=[['Add a side and a drink', price]], then=sub)
    else:
        if k == 'add' and len(opts) == 1: g['n'] = 'Add-ons'
        g['o'] = [[n, p] if p else [n] for n, p, _ in opts]
    sig = json.dumps(g, sort_keys=True)
    if sig not in gkey:
        base = {'flavor': 'fl', 'side': 'sd', 'drink': 'dr', 'sauce': 'sc', 'leave': 'lv', 'add': 'ad', 'combo': 'cb'}[k]
        n = sum(1 for x in gkey.values() if x.startswith(base))
        gkey[sig] = f'{base}{n + 1}'
        groups[gkey[sig]] = g
    return gkey[sig]

# ---------------------------------------------------------------- items
cats = {c['name']: c for c in src['categories']}
ranked = src['mostOrderedItems']['quantitySoldRanked'] + src['mostOrderedItems']['gpvRanked']
best = []
for i in ranked:
    if i not in best: best.append(i)
best = best[:8]
badges = {k: v[0]['label'] for k, v in src['itemBadges'].items()}
out, seen_ids, by_owner = [], set(), {}
for key, cname, sections in CATS:
    for sec in sections:
        for oid in cats[sec]['items']:
            it = items[oid]
            raw = it['name']
            iid = KEEP_IDS.get(raw) or slug(NAMES.get(raw, raw))
            if oid in by_owner:               # same dish listed in two sections: reuse it
                out.append({'ref': by_owner[oid], 'cat': key}); continue
            while iid in seen_ids: iid += '-' + key
            seen_ids.add(iid); by_owner[oid] = iid
            img = it['image']
            m = {'id': iid, 'name': NAMES.get(raw, raw.replace('New!!', '').strip()), 'cat': key, 'price': it['amount'] / 100,
                 'desc': tidy_desc(it['description']) or (cats[sec]['name'] if key == 'combos' and 'Combo' not in cats[sec]['name'] and 'COMBO' not in cats[sec]['name'] else ''),
                 'img': re.sub(r'[^A-Za-z0-9]', '', os.path.basename(img.split('?')[0]).rsplit('.', 1)[0])[-12:] if img else None,
                 'opt': [group(s) for s in it['modifierSets']]}
            if raw == 'Platter for 2' and key == 'combos': m['desc'] = 'A whole flame-grilled peri-chicken (8 pieces) with any 2 sides.'
            if key == 'kids': m['desc'] = (m['desc'] + ' Kids apple juice included.').strip() if 'apple juice' not in m['desc'].lower() else m['desc']
            if 'New!!' in raw or oid in badges: m['tag'] = 'New'
            if it.get('vegan'): m['vegan'] = 1
            if oid in best: m['best'] = best.index(oid) + 1
            if not m['opt']: del m['opt']
            if not m['desc']: del m['desc']
            out.append(m)
            out[-1]['_img'] = img

# Large sides and regular sides are the same food: share the photo where Owner has none.
photo_by_name = {}
for m in out:
    if 'id' in m and m['img']: photo_by_name.setdefault(re.sub(r'[^a-z]', '', m['name'].lower()), m['img'])
for m in out:
    if 'id' in m and not m['img']:
        m['img'] = photo_by_name.get(re.sub(r'[^a-z]', '', m['name'].lower()))
        if m['img']: m['_shared'] = 1

# ---------------------------------------------------------------- photos
if len(sys.argv) > 1:
    from PIL import Image
    folder, dest = sys.argv[1], os.path.join(ROOT, 'new/img/m')
    os.makedirs(dest, exist_ok=True)
    for m in out:
        if 'id' not in m or not m.get('_img'): continue
        f = os.path.join(folder, os.path.basename(m['_img'].split('?')[0]))
        if not os.path.exists(f): print('missing photo', m['name']); continue
        im = Image.open(f); im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
        for w in (400, 800):
            t = im.copy(); t.thumbnail((w, w * 2)); t.save(os.path.join(dest, f"{m['img']}-{w}.webp"), 'WEBP', quality=72, method=6)

for m in out: m.pop('_img', None); m.pop('_shared', None)

# ---------------------------------------------------------------- nutrition (src/nutrition.json: protein g, carbs g, fat g, calories)
nut = json.load(open(os.path.join(ROOT, 'src/nutrition.json')))
for m in out:
    if 'id' in m and m['id'] in nut['items']: m['n'] = nut['items'][m['id']]

# ---------------------------------------------------------------- write into app.js
cat_js = ',\n    '.join(json.dumps([k, n]) for k, n, _ in CATS)
grp_js = ',\n    '.join(f'{k}: {json.dumps(g, ensure_ascii=False)}' for k, g in groups.items())
item_js = ',\n    '.join(json.dumps(m, ensure_ascii=False) for m in out)
block = f"""  // MENU:start (generated by scripts/menu-import.py from the current periperiguys.com menu; edit there, not here)
  const CATS = [
    {cat_js}];
  const GROUPS = {{
    {grp_js}}};
  const MENU_RAW = [
    {item_js}];
  const NUTRI = {json.dumps({'sample': nut['sample'], 'o': nut['options']}, ensure_ascii=False)};
  // MENU:end"""
app = os.path.join(ROOT, 'new/app.js')
js = open(app).read()
js = re.sub(r'  // MENU:start.*?// MENU:end', lambda _: block, js, flags=re.S)
open(app, 'w').write(js)
print(f'{sum(1 for m in out if "id" in m)} dishes, {len(out)} menu entries, {len(groups)} option groups, best sellers: {[m["name"] for m in sorted([m for m in out if m.get("best")], key=lambda m: m["best"])]}')
