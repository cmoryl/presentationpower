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


def scatter(seed=7):
    """Gentle organic jitter on every logo (±220 x, ±160 y)."""
    rnd = _seeded(seed)
    for logo, cx, cy in placements():
        yield logo, cx + round((rnd() - .5) * 440), cy + round((rnd() - .5) * 320)


def column_drop():
    """Columns drop instead of rows: alternate columns sit lower."""
    for row in range(8):
        for column, logo in enumerate(ROW_ORDERS[row % 4]):
            drop = (-250, 250, 0, -250, 250, 0)[column]
            yield logo, column * 1600 + 800, row * 1150 + 650 + drop


VARIANTS = {'current': placements, 'brick': brick, 'scatter': scatter, 'column-drop': column_drop}
