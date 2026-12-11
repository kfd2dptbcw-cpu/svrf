# The swell line: SVRF's secondary mark

The secondary mark is a flat line with one V-shaped dip in it, like the surface of the sea with a trough in it. The idea and the original drawing came from the SVRF team.

It's used in two ways:

- **With the wordmark:** the line runs under "SVRF" in Flag Orange, with the dip directly under the V. The V appears twice without spelling anything new.
- **On its own:** as the waterline in the app icon. The top of the square is Ink, the bottom is Flag Orange, and the dip is cut into the edge between them.

## Files

| File | Use |
| --- | --- |
| `public/brand/svrf-wordmark-ink.svg` | Wordmark and line, light grounds (text converted to outlines) |
| `public/brand/svrf-wordmark-chalk.svg` | Wordmark and line, dark grounds |
| `public/brand/svrf-swell-orange.svg` / `-ink` / `-chalk` | The line on its own, in the original drawing's proportions |
| `public/brand/svrf-icon.svg` | Rounded icon: favicon, web app icon (`src/app/icon.svg` is a copy, served at `/icon.svg`) |
| `public/brand/svrf-icon-square.svg` | Square icon for platforms that round the corners themselves (iOS, social avatars). The iOS `AppIcon-512@2x.png` is rendered from this |

In code, use `<Wordmark />` and `<SwellLine />` from `src/components/brand/Wordmark.tsx`, and `<OgWordmark />` from `src/lib/brand/og.tsx` in Open Graph images. All of them share the geometry in `src/lib/brand/swell.ts`.

## Why this mark

1. **It shows what a forecast measures.** A swell line on the horizon is the subject of every SVRF forecast. Because it's a line and not a picture of an object, it doesn't look like clip art.
2. **The dip is the V without being a letter.** A V on its own reads as the Roman numeral five. A V in a line reads as a trough.
3. **It's built from the wordmark.** Its sizes come from Archivo Black's letter widths, so the dip always lands under the V at any size.
4. **It survives small sizes.** As a filled waterline, the icon is still clear at 16 px, where a thin line would disappear.

## Construction

All sizes are in em of the wordmark's font size.

- Line weight 0.08 em. The dip is 0.52 em wide and 0.216 em deep (about 40° slopes), centred under the V.
- The line starts 0.16 em below the text box and runs the full width of "SVRF".
- The standalone line uses the original drawing's proportions: 1314 long, 48 thick, a dip 300 wide and 124 deep.
- Icon (64 grid): the waterline sits at 36, with the dip 24 wide and 10 deep, reaching down to 46.

## Rules

- The line is Flag Orange under the wordmark. On its own it can be Ink or Chalk, but never on a Flag Orange background.
- Keep the dip under the V. Don't move it, add a second dip, or round it into a curve.
- Use the line sparingly on the site: under the wordmark, and as the footer divider. It's a signature, not a pattern.
