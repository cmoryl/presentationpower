# Tailgate stage: one scene per piece

`scene_piece_elev.py` draws a to-scale front elevation of the part of the stage each final piece hangs on, with the
piece as a flat magenta placeholder (die-cut pieces keep their cut outline). An image model renders that drawing
as a photograph. `scene_piece_place.py scene.png art-NN.png out.jpg` then places the final print preview on the
placeholder at its own proportions (hung pieces take the rendered length, wide pieces the rendered width; never
stretched), fills any remaining placeholder colour from the surroundings and prints rendered vs spec width:height.
A render whose placeholder is more than a few percent off spec is re-rendered, except the lower front, where the
spec height is restored from the stage floor up.
