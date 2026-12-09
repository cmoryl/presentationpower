import importlib.util
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location('templates', Path(__file__).with_name('sjb-stage-illustrator-templates.py'))
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

class TemplateGeometry(unittest.TestCase):
    def test_trim_envelope_matches_supplied_long_strip(self):
        g=module.box_geometry(20,240,None)
        self.assertEqual((g['width']*10/72,g['height']*10/72),(20,240))
    def test_unconfirmed_bleed_does_not_get_a_box(self):
        self.assertIsNone(module.box_geometry(384,60,None)['bleedBox'])
    def test_requested_allowance_expands_all_edges_without_resizing_trim(self):
        g=module.box_geometry(20,240,.5)
        self.assertEqual(g['trim'],[14.4,14.4,158.4,1742.4])
        for actual,expected in zip(g['bleedBox'],[10.8,10.8,162,1746]):
            self.assertAlmostEqual(actual,expected)

if __name__=='__main__': unittest.main()