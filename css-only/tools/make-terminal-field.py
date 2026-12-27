"""Draws public/terminal-field.webp: the dots of the CSS terminal, as one tall strip of frames.

One pixel in the image is one dot on the screen. terminal.css scales it up with image-rendering: pixelated and steps
through the frames. The field is written for this project (smooth looping noise, bent by more noise); it is not a port of
the Faulty Terminal shader, whose licence doesn't allow ported copies in a public repo.

It repeats left to right, top to bottom, and from the last frame back to the first, so it fills any screen.
Run it only to change the look:  python3 tools/make-terminal-field.py   (needs numpy, scipy and Pillow)
If COLS, ROWS or FRAMES change, change the matching numbers at the top of src/styles/terminal.css."""
import pathlib
import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates

COLS, ROWS, FRAMES = 64, 40, 40  # cells across, cells down, frames
CELL = 6                         # dots per cell: a 5 x 5 character and a 1 dot gap
LETTERS = 0.19                   # share of cells that carry an M, W or P at some point (mwpDensity in the live terminal's panel)
LETTER_STRENGTH = 0.46           # how much of their colour the letters keep (mwpColorStrength)
SEED = 2008

rng = np.random.default_rng(SEED)


def noise(t, y, x):
    """Smooth noise that wraps in time, height and width. Bigger numbers = finer detail."""
    ft, fy, fx = np.meshgrid(np.fft.fftfreq(FRAMES) * FRAMES, np.fft.fftfreq(ROWS) * ROWS, np.fft.fftfreq(COLS) * COLS, indexing='ij')
    keep = np.exp(-((ft / t) ** 2 + (fy / y) ** 2 + (fx / x) ** 2))
    n = np.fft.ifftn(np.fft.fftn(rng.standard_normal((FRAMES, ROWS, COLS))) * keep).real
    return n / n.std()


grid = np.meshgrid(np.arange(FRAMES), np.arange(ROWS), np.arange(COLS), indexing='ij')
bent = [grid[0], grid[1] + noise(1, 1.6, 1.6) * 5, grid[2] + noise(1, 1.6, 1.6) * 8]
field = map_coordinates(noise(1.6, 2.4, 3.2), bent, order=1, mode='grid-wrap') + 0.35 * noise(2.5, 6, 9)
level = np.clip((field + 0.95) / 2.7, 0, 1)  # 0 = dark, 1 = full character

# a dot lights when the cell is bright enough to reach it from the middle
yy, xx = np.mgrid[-2:3, -2:3]
reach = (yy**2 + xx**2) / 8 * 0.62 + 0.10

GLYPHS = [
    ['#...#', '##.##', '#.#.#', '#...#', '#...#'],  # M
    ['#...#', '#...#', '#.#.#', '##.##', '#...#'],  # W
    ['####.', '#...#', '####.', '#....', '#....'],  # P
]
glyphs = np.array([[[c == '#' for c in row] for row in g] for g in GLYPHS])

out = np.zeros((FRAMES * ROWS * CELL, COLS * CELL), np.uint8)
owner = rng.random((ROWS, COLS))
for r in range(ROWS):
    for c in range(COLS):
        shape = None
        if owner[r, c] < LETTERS:
            shape, start, length = rng.integers(3), rng.integers(FRAMES), rng.integers(10, 26)
        for f in range(FRAMES):
            y, x = (f * ROWS + r) * CELL, c * CELL
            v = level[f, r, c]
            dots = (v > reach) * (2 if v > 0.72 else 1)
            if shape is not None:
                age = (f - start) % FRAMES
                if age < length:
                    lit = glyphs[shape]
                    if age < 2 or age >= length - 2:  # scrambled as it arrives and goes
                        lit = rng.random((5, 5)) > 0.5
                    dots = lit * (3 + shape)
            out[y : y + 5, x : x + 5] = dots

img = Image.fromarray(out, 'P')
# 0 clear, 1 dim, 2 lit, then raspberry, coral and teal
img.putpalette([0, 0, 0, 0x36, 0x67, 0x77, 0x4A, 0x8A, 0x9B, 0xE0, 0x3A, 0x5C, 0xF7, 0x7A, 0x58, 0x1C, 0x86, 0x75])
path = pathlib.Path(__file__).parent.parent / 'public' / 'terminal-field.webp'
img.info['transparency'] = bytes([0, 120, 200] + [round(200 * LETTER_STRENGTH)] * 3)
img.convert('RGBA').save(path, lossless=True, quality=100, method=6)
print(path.name, img.size, f'{path.stat().st_size / 1024:.0f} KB')
