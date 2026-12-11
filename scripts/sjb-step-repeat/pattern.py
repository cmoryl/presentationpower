"""Balanced offset rows without the former one-logo-per-row diagonal cycle."""

ROW_ORDERS = (
    ('bowl', 'tp', 'share', 'cdm', 'bowl', 'tp'),
    ('share', 'bowl', 'cdm', 'tp', 'share', 'cdm'),
    ('tp', 'cdm', 'bowl', 'share', 'tp', 'cdm'),
    ('cdm', 'share', 'tp', 'bowl', 'share', 'bowl'),
)
ROW_OFFSETS = (-100, 100, -150, 150, 100, -100, 150, -150)


def placements():
    for row, offset in enumerate(ROW_OFFSETS):
        for column, logo in enumerate(ROW_ORDERS[row % len(ROW_ORDERS)]):
            yield logo, column * 1600 + 800 + offset, row * 1200 + 600

# Alternative stagger studies (review only; live v4 files use `placements`).
def _seeded(seed):
    state = seed
    def rnd():
        nonlocal state
        state = (state * 1103515245 + 12345) % 2**31
        return state / 2**31
    return rnd


def brick():
    """Classic half-drop brick: alternate rows shift half a column."""
    for row in range(8):
        shift = 740 if row % 2 else 0
        order = ROW_ORDERS[(row * 3) % 4]
        for column, logo in enumerate(order):
            yield logo, column * 1480 + 850 + shift, row * 1200 + 600


SIZES = {'bowl': (850, 850), 'tp': (1200, 124), 'share': (1150, 240), 'cdm': (1050, 441)}
MIN_GAP = 250  # 2.5 in clear space between logo boxes (share.com includes its backing)
EDGE = 100


def _clear(a, b):
    (la, xa, ya), (lb, xb, yb) = a, b
    wa, ha = SIZES[la]; wb, hb = SIZES[lb]
    return (abs(xa - xb) - (wa + wb) / 2 >= MIN_GAP) or (abs(ya - yb) - (ha + hb) / 2 >= MIN_GAP)


def scatter(seed=7, source=None):
    """Organic jitter (±220 x, ±160 y), re-drawn until every logo keeps MIN_GAP clear space."""
    rnd = _seeded(seed)
    placed = []
    for logo, cx, cy in (placements() if source is None else source()):
        w, h = SIZES[logo]
        for attempt in range(400):
            k = 1 - attempt / 400
            x = cx + round((rnd() - .5) * 440 * k)
            y = cy + round((rnd() - .5) * 320 * k)
            cand = (logo, x, y)
            inside = EDGE <= x - w / 2 and x + w / 2 <= 9600 - EDGE and EDGE <= y - h / 2 and y + h / 2 <= 9600 - EDGE
            if inside and all(_clear(cand, p) for p in placed):
                break
        else:
            raise ValueError(f'no clear spot for {logo} at {cx},{cy}')
        placed.append(cand)
    yield from placed


def column_drop():
    """Columns drop instead of rows: alternate columns sit lower."""
    for row in range(8):
        for column, logo in enumerate(ROW_ORDERS[row % 4]):
            drop = (-250, 250, 0, -250, 250, 0)[column]
            yield logo, column * 1600 + 800, row * 1150 + 650 + drop


VARIANTS = {'current': placements, 'brick': brick, 'scatter': scatter, 'column-drop': column_drop}


# Logo-order studies: same spacing as `placements`, different logo sequences.
ORDER_SETS = {
    'order-pairs': (  # sponsors paired, Bowl shield anchors alternate rows
        ('bowl', 'share', 'tp', 'cdm', 'bowl', 'share'),
        ('tp', 'cdm', 'bowl', 'share', 'tp', 'cdm'),
        ('share', 'bowl', 'cdm', 'tp', 'share', 'bowl'),
        ('cdm', 'tp', 'share', 'bowl', 'cdm', 'tp'),
    ),
    'order-mirror': (  # each row reverses the one above
        ('bowl', 'tp', 'cdm', 'share', 'tp', 'bowl'),
        ('share', 'cdm', 'bowl', 'tp', 'cdm', 'share'),
        ('tp', 'bowl', 'share', 'cdm', 'bowl', 'tp'),
        ('cdm', 'share', 'tp', 'bowl', 'share', 'cdm'),
    ),
    'order-shuffle': (  # irregular sequence, no repeating step
        ('tp', 'bowl', 'cdm', 'share', 'bowl', 'tp'),
        ('cdm', 'share', 'tp', 'bowl', 'cdm', 'share'),
        ('bowl', 'cdm', 'share', 'tp', 'share', 'bowl'),
        ('share', 'tp', 'bowl', 'cdm', 'tp', 'cdm'),
    ),
}


def _ordered(orders):
    def gen():
        for row, offset in enumerate(ROW_OFFSETS):
            for column, logo in enumerate(orders[row % 4]):
                yield logo, column * 1600 + 800 + offset, row * 1200 + 600
    return gen


VARIANTS.update({k: _ordered(v) for k, v in ORDER_SETS.items()})

# Alternate sequences retain Scatter's spacing safeguards and unchanged logo artwork.
for key, orders in ORDER_SETS.items():
    VARIANTS['scatter-' + key.removeprefix('order-')] = lambda orders=orders: scatter(source=_ordered(orders))


# Dec 11 2026 "Compact" variety: logos at 82% so a ninth row fits (54 logos).
COMPACT_SCALE = 0.82
COMPACT_ROWS = 9


def compact(seed=11):
    rnd = _seeded(seed)
    sizes = {k: (w * COMPACT_SCALE, h * COMPACT_SCALE) for k, (w, h) in SIZES.items()}
    gap, pitch = MIN_GAP * COMPACT_SCALE, 9600 / COMPACT_ROWS
    def clear(a, b):
        (la, xa, ya), (lb, xb, yb) = a, b
        wa, ha = sizes[la]; wb, hb = sizes[lb]
        return abs(xa - xb) - (wa + wb) / 2 >= gap or abs(ya - yb) - (ha + hb) / 2 >= gap
    placed = []
    for row in range(COMPACT_ROWS):
        offset = ROW_OFFSETS[row % len(ROW_OFFSETS)] * COMPACT_SCALE
        for column, logo in enumerate(ROW_ORDERS[row % len(ROW_ORDERS)]):
            cx, cy = column * 1600 + 800 + offset, row * pitch + pitch / 2
            w, h = sizes[logo]
            for attempt in range(400):
                k = 1 - attempt / 400
                cand = (logo, cx + round((rnd() - .5) * 360 * k), cy + round((rnd() - .5) * 240 * k))
                x, y = cand[1], cand[2]
                if EDGE <= x - w / 2 and x + w / 2 <= 9600 - EDGE and EDGE <= y - h / 2 and y + h / 2 <= 9600 - EDGE and all(clear(cand, p) for p in placed):
                    break
            else:
                raise ValueError(f'no clear spot for {logo} row {row}')
            placed.append(cand)
    yield from placed


VARIANTS['compact'] = compact
