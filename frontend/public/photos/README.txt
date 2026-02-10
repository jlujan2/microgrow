Microgrow stage photos (auto-sliced)

Files:
- peas_day3.png : single hero image
- setA_3x3_r{row}_c{col}.png : tiles from the 3x3 collage
- setB_4x3_r{row}_c{col}.png : tiles from the 4x3 collage

Suggested mapping (based on visible labels):
setA_3x3 (3 rows x 3 cols)
  Row 1: Peas Day3 / Day5 / Day7
  Row 2: Broccoli (left tile label) / Day5 / Day7
  Row 3: Beets (left tile label) / Day5 / Radish (right tile label)

setB_4x3 (4 rows x 3 cols)
  Row 1: Sunflowers / Day3 / Day5 or Day9 (labels vary by tile)
  Row 2: Radish / Day3 / Day7 / Day9 (labels vary)
  Row 3: Broccoli / Day3 / Day7 / Day9 (labels vary)
  Row 4: Beets / Day3 / Day7 / Day9 (labels vary)

Next step:
Copy this folder into your React app:
  frontend/public/photos/

Then in the UI use URLs like:
  /photos/peas_day3.png
  /photos/setB_4x3_r3_c2.png
