import unittest
from collections import Counter
from pattern import placements, ROW_ORDERS, ROW_OFFSETS


class PatternTests(unittest.TestCase):
    def test_equal_sponsor_presence(self):
        self.assertEqual(Counter(logo for logo, _, _ in placements()),
                         {'bowl': 12, 'tp': 12, 'share': 12, 'cdm': 12})

    def test_rows_are_staggered(self):
        self.assertTrue(all(a != b for a, b in zip(ROW_OFFSETS, ROW_OFFSETS[1:])))

    def test_no_one_step_diagonal_cycle(self):
        for previous, current in zip(ROW_ORDERS, ROW_ORDERS[1:]):
            self.assertNotEqual(current[:-1], previous[1:])
            self.assertNotEqual(current[1:], previous[:-1])

    def test_wordmarks_fit_with_half_inch_edge_clearance(self):
        for _, x, y in placements():
            self.assertGreaterEqual(x - 600, 50)
            self.assertLessEqual(x + 600, 9550)
            self.assertGreaterEqual(y - 425, 50)
            self.assertLessEqual(y + 425, 9550)


if __name__ == '__main__':
    unittest.main()

def test_scatter_keeps_clear_space_and_counts():
    from collections import Counter
    from itertools import combinations
    from pattern import scatter, _clear
    p = list(scatter())
    assert len(p) == 48 and set(Counter(l for l, _, _ in p).values()) == {12}
    assert all(_clear(a, b) for a, b in combinations(p, 2))


def test_alternate_orders_keep_all_logos_clear_and_inside():
    from itertools import combinations
    from pattern import VARIANTS, SIZES, EDGE, _clear
    for key in ('scatter-pairs', 'scatter-mirror', 'scatter-shuffle'):
        p = list(VARIANTS[key]())
        assert Counter(l for l, _, _ in p) == {'bowl': 12, 'tp': 12, 'share': 12, 'cdm': 12}
        assert all(_clear(a, b) for a, b in combinations(p, 2))
        for logo, x, y in p:
            w, h = SIZES[logo]
            assert EDGE <= x - w / 2 and x + w / 2 <= 9600 - EDGE
            assert EDGE <= y - h / 2 and y + h / 2 <= 9600 - EDGE


def test_compact_adds_a_ninth_row_of_smaller_logos():
    from pattern import compact
    spots = list(compact())
    assert len(spots) == 54
    assert len({round(y / (9600 / 9) - .5) for _, _, y in spots}) == 9
