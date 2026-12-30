"""الرابع العلمي · الفصل الأول — الرسوم التوضيحية داخل نص الدروس.
كل رسم SVG بسطر واحد، ألوانه من متغيرات الألوان في engine.css فيتبع الوضع الفاتح والداكن، ويعمل دون اتصال.
في الدرس:  html: <عنوان اختياري>  ثم سطر  | @fig:name"""
INF = float('inf')
W = 600


def _n(v):
    if v == INF: return '∞'
    if v == -INF: return '−∞'
    v = round(v, 2)
    s = str(int(v)) if v == int(v) else str(v)
    return s.replace('-', '−')


def _t(x, y, s, col='ink2', size=18, w=700, anchor='middle', rtl=False):
    d = ' direction="rtl"' if rtl else ''
    if rtl: anchor = {'end': 'start', 'start': 'end'}.get(anchor, anchor)   # in RTL text, «start» is the right edge
    return f'<text x="{x:.1f}" y="{y:.1f}" text-anchor="{anchor}" dominant-baseline="middle" font-size="{size}" font-weight="{w}"{d} style="fill:var(--{col})">{s}</text>'


def _svg(h, body, label, width=W):
    return (f'<figure class="gfig" style="margin:14px 0;text-align:center"><svg viewBox="0 0 {width} {h}" role="img" aria-label="{label}" '
            f'style="width:100%;max-width:{width}px;height:auto;direction:ltr;font-family:inherit">{body}</svg></figure>')


def line(rows, w, label, ticks=None, step=1, marks=(), width=W, rh=66, top=28, lab_w=0, sym=None):
    """rows: [(intervals, colour, label)] ; interval = (a, b, a_in, b_in) ; sym: {value: text} for symbolic tick labels"""
    x0, x1 = w
    L, R = 20 + lab_w, width - 20
    X = lambda v: L + 14 + (max(x0 - .7, min(x1 + .7, v)) - x0) / (x1 - x0) * (R - L - 28)
    out = []
    for i, (I, col, lab) in enumerate(rows):
        y = top + 18 + i * rh
        out.append(f'<path d="M{L} {y}H{R}M{R} {y}l-9 -5M{R} {y}l-9 5M{L} {y}l9 -5M{L} {y}l9 5" style="stroke:var(--axis);fill:none" stroke-width="1.6"/>')
        vals = ticks if ticks is not None else [x0 + k * step for k in range(int(round((x1 - x0) / step)) + 1)]
        out.append('<path d="' + ''.join(f'M{X(t):.0f} {y - 5}v10' for t in vals) + '" style="stroke:var(--axis)" stroke-width="1.2"/>')
        out.append(f'<g text-anchor="middle" font-size="16" style="fill:var(--muted)">' + ''.join(f'<text x="{X(t):.0f}" y="{y + 27}">{(sym or {}).get(t, _n(t))}</text>' for t in vals) + '</g>')
        for (a, b, ia, ib) in I:
            xa = X(a) if a != -INF else L + 2
            xb = X(b) if b != INF else R - 2
            out.append(f'<path d="M{xa:.1f} {y}H{xb:.1f}" style="stroke:var(--{col})" stroke-width="6" stroke-linecap="round" opacity=".88"/>')
            for v, xv, inc, sgn in ((a, xa, ia, 1), (b, xb, ib, -1)):
                if v in (INF, -INF):
                    out.append(f'<path d="M{xv + sgn * 10:.1f} {y - 8}L{xv - sgn * 1:.1f} {y}L{xv + sgn * 10:.1f} {y + 8}" style="stroke:var(--{col});fill:none" stroke-width="2.6"/>')
                else:
                    fill = f'var(--{col})' if inc else 'var(--surface)'
                    out.append(f'<circle cx="{xv:.1f}" cy="{y}" r="6.5" style="fill:{fill};stroke:var(--{col})" stroke-width="2.6"/>')
        if lab:
            if lab_w: out.append(_t(lab_w - 4, y, lab, col, 18, 700, 'end'))
            else: out.append(_t(R - 6, y - 20, lab, col, 18, 700, 'end'))
    for m in marks:
        ya, yb = top + 4, top + 18 + (len(rows) - 1) * rh + 8
        out.append(f'<path d="M{X(m):.1f} {ya}V{yb}" style="stroke:var(--bad)" stroke-width="1.3" stroke-dasharray="3 4"/>')
    h = top + 18 + (len(rows) - 1) * rh + 40
    return _svg(h, ''.join(out), label, width)


def side(left, right, label, cap_l='صحيح', cap_r='خطأ شائع'):
    """two small figures side by side: (svg-body, height) pairs drawn in 290-wide halves"""
    (bl, hl), (br, hr) = left, right
    h = max(hl, hr) + 34
    body = (f'<g>{_t(150, 14, "✓ " + cap_l, "ok", 18, 700, rtl=True)}<g transform="translate(0,26)">{bl}</g></g>'
            f'<g transform="translate(310,0)">{_t(140, 14, "✗ " + cap_r, "bad", 18, 700, rtl=True)}'
            f'<rect x="2" y="24" width="282" height="{hr + 6}" rx="10" style="fill:var(--bad);stroke:var(--bad)" fill-opacity=".05" stroke-opacity=".35" stroke-dasharray="5 4"/>'
            f'<g transform="translate(0,26)">{br}</g></g>')
    return _svg(h, body, label)


def mini(I, w, col, lab, marks=(), width=290):
    """body of a one-row number line, 290 wide (for side-by-side figures)"""
    s = line([(I, col, lab)], w, lab, width=width, top=6)
    body = s.split('font-family:inherit">', 1)[1].rsplit('</svg>', 1)[0]
    return body, 82


def card(title, rows, label, colw=(170, 230, 200)):
    """concept card: rows of 3 cells (text or ('nl', interval)) under a title"""
    rh, top = 60, 52
    h = top + rh * len(rows) + 14
    out = [f'<rect x="2" y="2" width="{W - 4}" height="{h - 4}" rx="16" style="fill:var(--surface2);stroke:var(--line)" stroke-width="1.5"/>',
           _t(W - 22, 28, title, 'f', 21, 800, 'end', rtl=True)]
    xs = [W - 16 - colw[0], W - 16 - colw[0] - colw[1], 16]
    for i, r in enumerate(rows):
        y = top + i * rh
        if i: out.append(f'<path d="M16 {y}H{W - 16}" style="stroke:var(--line)" stroke-width="1"/>')
        cx = [W - 16 - colw[0] / 2, W - 16 - colw[0] - colw[1] / 2, 16 + colw[2] / 2]
        for j, c in enumerate(r):
            yc = y + rh / 2
            if isinstance(c, tuple) and c[0] == 'nl':
                (a, b, ia, ib), col = c[1], c[2] if len(c) > 2 else 'f'
                x0, x1 = 16 + 14, 16 + colw[2] - 14
                X = lambda v: x0 + (v - c[3][0]) / (c[3][1] - c[3][0]) * (x1 - x0)
                out.append(f'<path d="M{x0 - 8} {yc}H{x1 + 8}" style="stroke:var(--axis)" stroke-width="1.4"/>')
                xa = X(a) if a != -INF else x0 - 6
                xb = X(b) if b != INF else x1 + 6
                out.append(f'<path d="M{xa:.1f} {yc}H{xb:.1f}" style="stroke:var(--{col})" stroke-width="5" stroke-linecap="round"/>')
                for v, xv, inc in ((a, xa, ia), (b, xb, ib)):
                    if v in (INF, -INF):
                        g = 1 if v == -INF else -1
                        out.append(f'<path d="M{xv + g * 9:.1f} {yc - 7}L{xv - g:.1f} {yc}L{xv + g * 9:.1f} {yc + 7}" style="stroke:var(--{col});fill:none" stroke-width="2.4"/>')
                    else:
                        out.append(f'<circle cx="{xv:.1f}" cy="{yc}" r="5.5" style="fill:{"var(--" + col + ")" if inc else "var(--surface)"};stroke:var(--{col})" stroke-width="2.4"/>')
                        out.append(_t(xv, yc + 19, _n(v), 'muted', 14, 600))
            else:
                txt, col, rtl = (c, 'ink', False) if isinstance(c, str) else (c[0], c[1], c[2] if len(c) > 2 else False)
                out.append(_t(cx[j], yc, txt, col, 18, 700, rtl=rtl))
    return _svg(h, ''.join(out), label)


A, B = -2, 3
FIGS = {}

# ---- concept card: one interval, three representations ----
FIGS['card-3rep'] = card('الفترة بثلاث صور', [
    (('الرمز', 'muted', True), ('المجموعة بالصفة المميزة', 'muted', True), ('الرسم', 'muted', True)),
    (('[−2 , 3)', 'f'), ('{x ∈ R : −2 ≤ x < 3}', 'ink'), ('nl', (-2, 3, 1, 0), 'f', (-4, 5))),
    (('(−2 , 3]', 'c'), ('{x ∈ R : −2 < x ≤ 3}', 'ink'), ('nl', (-2, 3, 0, 1), 'c', (-4, 5))),
    (('[3 , ∞)', 'tan'), ('{x ∈ R : x ≥ 3}', 'ink'), ('nl', (3, INF, 1, 0), 'tan', (-4, 5))),
], 'بطاقة: الفترة بالرمز والمجموعة والرسم')

# ---- concept card: bracket <-> sign <-> dot ----
FIGS['card-br'] = card('القوس ⇔ العلامة ⇔ النقطة', [
    (('القوس', 'muted', True), ('العلامة', 'muted', True), ('على مستقيم الأعداد', 'muted', True)),
    (('[  ]  مربع', 'f', True), ('≤  أو  ≥   (الطرف منتمٍ)', 'f', True), ('nl', (0, 3, 1, 1), 'f', (-1, 4))),
    (('(  )  مدوّر', 'c', True), ('<  أو  >   (الطرف غير منتمٍ)', 'c', True), ('nl', (0, 3, 0, 0), 'c', (-1, 4))),
    (('عند  ∞  دائماً مدوّر', 'tan', True), ('لا يُكتب في المتباينة', 'tan', True), ('nl', (0, INF, 1, 0), 'tan', (-1, 4))),
], 'بطاقة: نوع القوس والعلامة والنقطة', colw=(170, 230, 200))

# ---- book p.7: the eight kinds of intervals (a, b as letters) ----
sym = {-1: 'a', 1: 'b'}
FIGS['iv-bounded'] = line([
    ([(-1, 1, 0, 0)], 'f', '(a , b)  مفتوحة'), ([(-1, 1, 1, 1)], 'c', '[a , b]  مغلقة'),
    ([(-1, 1, 1, 0)], 'int', '[a , b)  نصف مغلقة'), ([(-1, 1, 0, 1)], 'tan', '(a , b]  نصف مغلقة')],
    (-2, 2), 'الفترات المحددة الأربع', ticks=[-1, 1], sym=sym, lab_w=210, rh=58)
FIGS['iv-unbounded'] = line([
    ([(-1, INF, 0, 0)], 'f', '(a , ∞)'), ([(-INF, 1, 0, 0)], 'c', '(−∞ , b)'), ([(-1, INF, 1, 0)], 'int', '[a , ∞)'),
    ([(-INF, 1, 0, 1)], 'tan', '(−∞ , b]'), ([(-INF, INF, 0, 0)], 'chord', '(−∞ , ∞) = R')],
    (-2, 2), 'الفترات غير المحددة الخمس', ticks=[-1, 1], sym=sym, lab_w=160, rh=58)

# ---- book examples ----
FIGS['ex2'] = line([([(4, 7, 1, 1)], 'f', '[4 , 7]'), ([(-2, 5, 0, 1)], 'c', '(−2 , 5]'),
                    ([(11, 15, 0, 0)], 'int', '(11 , 15)'), ([(-10, 2, 1, 0)], 'tan', '[−10 , 2)')],
                   (-12, 16), 'مثال 2: تمثيل الفترات الأربع', step=4, lab_w=110, rh=58)
FIGS['ex3'] = line([([(-INF, 3, 0, 0)], 'f', '(−∞ , 3)'), ([(5, INF, 1, 0)], 'c', '[5 , ∞)'), ([(-INF, INF, 0, 0)], 'int', '(−∞ , ∞)')],
                   (-2, 8), 'مثال 3: الفترات غير المحددة', lab_w=110, rh=58)
FIGS['ex4'] = line([([(-1, 4, 0, 0)], 'c', '(−1 , 4)'), ([(-4, 1, 1, 1)], 'tan', '[−4 , 1]'),
                    ([(-1, 1, 0, 1)], 'f', '∩ = (−1 , 1]'), ([(-4, 4, 1, 0)], 'int', '∪ = [−4 , 4)')],
                   (-5, 5), 'مثال 4: التقاطع والاتحاد', marks=(-1, 1), lab_w=130, rh=58)
FIGS['ex5'] = line([([(0, 5, 1, 1)], 'c', 'A = [0 , 5]'), ([(-3, 2, 1, 1)], 'tan', 'B = [−3 , 2]'),
                    ([(2, 5, 0, 1)], 'f', 'A − B = (2 , 5]'), ([(-INF, 0, 0, 0), (5, INF, 0, 0)], 'int', 'Aᶜ')],
                   (-4, 7), 'مثال 5: الفرق والمتممة', marks=(2,), lab_w=150, rh=58)

# ---- concept card: the four operations on one picture ----
FIGS['card-ops'] = line([([(0, 5, 1, 1)], 'c', 'A'), ([(-3, 2, 1, 1)], 'tan', 'B'),
                         ([(0, 2, 1, 1)], 'f', 'A ∩ B : في الاثنين'), ([(-3, 5, 1, 1)], 'int', 'A ∪ B : في أيٍّ منهما'),
                         ([(2, 5, 0, 1)], 'chord', 'A − B : في A فقط'), ([(-INF, 0, 0, 0), (5, INF, 0, 0)], 'bad', 'Aᶜ : خارج A')],
                        (-4, 7), 'بطاقة: العمليات الأربع على الفترات', lab_w=190, rh=54)

# ---- common mistakes (right vs wrong) ----
FIGS['mis-inf'] = side(mini([(2, INF, 1, 0)], (0, 6), 'f', '[2 , ∞)'), mini([(2, INF, 1, 1)], (0, 6), 'bad', '[2 , ∞]'),
                       'خطأ شائع: قوس مربع عند ما لانهاية', cap_r='∞ ليس عدداً ينتمي')
FIGS['mis-diff'] = side(mini([(2, 5, 0, 1)], (-1, 6), 'f', 'A − B = (2 , 5]'), mini([(2, 5, 1, 1)], (-1, 6), 'bad', '[2 , 5]'),
                        'خطأ شائع في الفرق: 2 تنتمي إلى B فتُحذف', cap_r='\u20662 ∈ B\u2069 فلا تبقى')
FIGS['mis-comp'] = side(mini([(-INF, 4, 0, 0), (6, INF, 0, 0)], (2, 8), 'f', '[4 , 6]ᶜ'), mini([(-INF, 4, 0, 1), (6, INF, 1, 0)], (2, 8), 'bad', '[4 , 6]ᶜ'),
                        'خطأ شائع في المتممة: نسخ الأقواس نفسها', cap_r='المتممة تعكس الأقواس')


# ---- distributive & order: commutative vs associative tiles ----
def _tiles():
    out = []
    def tile(x, y, w, s, col):
        out.append(f'<rect x="{x}" y="{y}" width="{w}" height="34" rx="8" style="fill:var(--{col});stroke:var(--{col})" fill-opacity=".14" stroke-width="2"/>')
        out.append(_t(x + w / 2, y + 17, s, col, 16))
    # commutative: order changes
    out.append(_t(W - 20, 20, 'التبديل: يتغيّر الترتيب', 'f', 15, 800, 'end', rtl=True))
    tile(370, 34, 60, 'a', 'f'); out.append(_t(445, 51, '+', 'ink2', 18)); tile(460, 34, 60, 'b', 'c')
    out.append(_t(345, 51, '=', 'ink2', 18))
    tile(170, 34, 60, 'b', 'c'); out.append(_t(245, 51, '+', 'ink2', 18)); tile(260, 34, 60, 'a', 'f')
    # associative: brackets move, order stays
    out.append(_t(W - 20, 100, 'التجميع: تتغيّر الأقواس والترتيب ثابت', 'int', 15, 800, 'end', rtl=True))
    def grp(x0, x1, y):
        out.append(f'<rect x="{x0}" y="{y}" width="{x1 - x0}" height="44" rx="12" style="fill:none;stroke:var(--int)" stroke-width="2" stroke-dasharray="5 4"/>')
    y = 116
    grp(355, 505, y - 5); tile(365, y, 50, 'a', 'f'); out.append(_t(425, y + 17, '+', 'ink2', 18)); tile(440, y, 50, 'b', 'c')
    out.append(_t(520, y + 17, '+', 'ink2', 18)); tile(535, y, 50, 'c', 'tan')
    out.append(_t(330, y + 17, '=', 'ink2', 18))
    grp(95, 245, y - 5); tile(20, y, 50, 'a', 'f'); out.append(_t(85, y + 17, '+', 'ink2', 18))
    tile(105, y, 50, 'b', 'c'); out.append(_t(170, y + 17, '+', 'ink2', 18)); tile(185, y, 50, 'c', 'tan')
    return _svg(172, ''.join(out), 'التبديل مقابل التجميع')


FIGS['tiles-ca'] = _tiles()
