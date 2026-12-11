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