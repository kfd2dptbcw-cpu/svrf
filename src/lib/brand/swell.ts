/**
 * The SVRF swell line: a flat horizon with one V-shaped trough. It sits under
 * the wordmark with the trough directly beneath the V, and on its own it is
 * the waterline in the app icon. All sizes are in em of the wordmark's font
 * size, so the line scales with the type wherever it's drawn.
 */

/** Advance widths of S, V, R and F in Archivo Black (em). */
const ADVANCE = { S: 0.722, V: 0.778, R: 0.778, F: 0.667 } as const;

/** Line weight, trough half-width and trough depth (em). Depth / half-width ≈ 0.83, a ~40° slope. */
export const SWELL = { stroke: 0.08, half: 0.26, depth: 0.216, gap: 0.16 } as const;

export const FLAG_ORANGE = "#FF4E1F";

/** Width of "SVRF" and the centre of its V for a given letter-spacing (em). */
export function wordmarkMetrics(tracking = 0) {
  const width = ADVANCE.S + ADVANCE.V + ADVANCE.R + ADVANCE.F + 4 * tracking;
  const vCentre = ADVANCE.S + tracking + ADVANCE.V / 2;
  return { width, vCentre };
}

/** Height of the swell line's box (em): the trough plus the line's weight. */
export const swellHeight = SWELL.depth + SWELL.stroke * 1.5;

/**
 * SVG path for the line in a viewBox of `width × swellHeight` em scaled by
 * `unit` (1000 keeps numbers whole). Stroke it with `SWELL.stroke * unit`.
 */
export function swellPath(width: number, dipCentre: number, unit = 1000) {
  const y = (SWELL.stroke / 2) * unit;
  const left = (dipCentre - SWELL.half) * unit;
  const right = (dipCentre + SWELL.half) * unit;
  const bottom = y + SWELL.depth * unit;
  return `M0 ${y}H${left}L${dipCentre * unit} ${bottom}L${right} ${y}H${width * unit}`;
}
