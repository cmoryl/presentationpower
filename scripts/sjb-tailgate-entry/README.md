# Tailgate entry-area scenes

Realistic VIP entrance and stadium entrance portal scenes shown on the Tailgate page (visualisation only).

1. A to-scale elevation is drawn from the supplied sizes (VIP gate 18 x 12 ft with a 16 x 3 ft header and
   7 ft 6 in x 3 ft barricade covers; portal 42 x 13 ft with a 40 x 4 ft header), panels in flat magenta.
2. The elevation is rendered as a photograph by an image model; the magenta panels stay blank.
3. `scene_place.py scene.png out.jpg header.png [barrier.png]` finds each magenta panel and places the final
   print preview on it at the artwork's own proportions (never stretched): a panel rendered too thin is restored
   to the spec height, a slightly-off panel is padded with the artwork's edge colour. It prints rendered vs drawn
   width:height for every panel (spec: 5.33, 2.5, 10).

Angled views are not published: the image model did not hold the 18 x 12 ft gate proportions off-axis.

The entry photo-op wall (20 x 12 ft, spec 1.67) is placed the same way; with people posing in front of it run
`UNION=1 scene_place.py ...` so every visible piece of the placeholder counts as the one panel.
