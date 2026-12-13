# Feather flag scenes

Visualisation only. `elev.py` draws three 24.5 x 105.5 in flag faces to scale (112 px per ft) in flat magenta;
an image model renders the setting; `place.py scene.png out.jpg flag-1.png flag-2.png flag-3.png` places the
supplied previews left to right at 1:4.306 (never stretched) and asserts each rendered face is within 8% of spec.
The flags are drawn as rectangular pole banners because the supplied pages are rectangles and no die line is confirmed.
