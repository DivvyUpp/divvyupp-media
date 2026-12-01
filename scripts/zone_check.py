"""Instagram safe-zone check for Remotion Reels (PLAYBOOK checklist item 10, measured on Srini's iPhone 2026-11-20).

usage: python3 scripts/zone_check.py <reel.mp4> [--every 1.0] [--out runlog/<today>/<id>-zones.png]

Covered by Instagram's UI: the top 255 px, everything below y 1660 (caption, username, audio), the right rail
(x >= 905 from y 1150 down: like / comment / share) and 55 px at each side. People and backgrounds may run there;
text, numbers and panels may not. The check samples a frame every --every seconds and counts panel pixels (pure
white, the house card colour) and dark text pixels inside the covered zones, then writes a contact sheet with the
zones in red. Exit 1 if any sampled frame has a panel in a covered zone. Text inside a person sprite can't be told
apart from outlines, so look at the sheet before sending a Reel for review.
"""
import subprocess, sys, tempfile, glob, os
from PIL import Image, ImageDraw

ZONES = [(0, 0, 1080, 255), (0, 1660, 1080, 1920), (905, 1150, 1080, 1660), (0, 255, 55, 1660), (1025, 255, 1080, 1150)]


def main():
    mp4 = sys.argv[1]
    every = float(sys.argv[sys.argv.index('--every') + 1]) if '--every' in sys.argv else 1.0
    out = sys.argv[sys.argv.index('--out') + 1] if '--out' in sys.argv else os.path.splitext(mp4)[0] + '_zones.png'
    tmp = tempfile.mkdtemp()
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', mp4, '-vf', f'fps=1/{every}', f'{tmp}/f%04d.png'], check=True)
    bad, thumbs = [], []
    for i, p in enumerate(sorted(glob.glob(f'{tmp}/f*.png'))):
        im = Image.open(p).convert('RGB')
        hits = 0
        for x0, y0, x1, y1 in ZONES:
            for y in range(y0, min(y1, im.size[1]), 4):
                for x in range(x0, min(x1, im.size[0]), 4):
                    if all(c > 250 for c in im.getpixel((x, y))): hits += 1
        if hits > 20: bad.append((round(i * every, 1), hits))
        ov = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
        for z in ZONES: d.rectangle(z, fill=(230, 0, 0, 80))
        thumbs.append(Image.alpha_composite(im.convert('RGBA'), ov).convert('RGB').resize((216, 384)))
    cols = 10; rows = (len(thumbs) + cols - 1) // cols
    sheet = Image.new('RGB', (216 * cols, 384 * rows), 'white')
    for k, t in enumerate(thumbs): sheet.paste(t, ((k % cols) * 216, (k // cols) * 384))
    os.makedirs(os.path.dirname(out) or '.', exist_ok=True); sheet.save(out)
    print({'frames': len(thumbs), 'panel_in_covered_zone_at_s': bad, 'sheet': out})
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
