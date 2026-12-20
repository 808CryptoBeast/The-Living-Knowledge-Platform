# Hand-entered figures, narrative relations, tradition, places and stars.
# exec'd inside mk_mookuauhau.py (people, places, stars, add_rel, wa_of, okina, slug, LINES available).
# Every relation cites its chant lines; tradition relations carry no lines and are marked as such.

def _was(lines):
    return sorted({wa_of(n) for n in lines if wa_of(n)})

def fig(pid, name, lines, kind='figure', gender='', alt=(), note=''):
    if pid in people:
        p = people[pid]
        p['lines'] = sorted(set(p['lines']) | set(lines))
        p['wa'] = _was(p['lines'])
        p['alt'] = sorted(set(p.get('alt', [])) | set(alt))
        if note and note not in p.get('note', ''):
            p['note'] = (p.get('note', '') + ' ' + note).strip()
        return pid
    people[pid] = {'id': pid, 'name': name, 'gender': gender, 'kind': kind,
                   'wa': _was(lines), 'lines': sorted(set(lines)), 'alt': list(alt), 'note': note}
    return pid

def place(pid, name, kind, lines, note='', alt=()):
    places[pid] = {'id': pid, 'name': name, 'kind': kind, 'wa': _was(lines),
                   'lines': sorted(set(lines)), 'alt': list(alt), 'note': note}
    return pid

def rel(t, a, b, lines, status='stated', note=''):
    add_rel(t, a, b, list(lines), status, 'beckwith-1951', note)

def trad(t, a, b, note):
    add_rel(t, a, b, [], 'tradition', 'tradition', note)

def kids(parents, children, lines, status='stated', note=''):
    for pa in parents:
        for c in children:
            rel('parent', pa, c, lines, status, note)

def sibs(ids, lines, status='stated', note=''):
    for i in range(len(ids) - 1):
        rel('sibling', ids[i], ids[i + 1], lines, status, note)

for part in ('mk_manual_1.py', 'mk_manual_2.py', 'mk_manual_3.py', 'mk_manual_4.py', 'mk_manual_5.py'):
    exec(open(SCRATCH + '/' + part, encoding='utf-8').read())

for p in people.values():
    p.setdefault('alt', [])
