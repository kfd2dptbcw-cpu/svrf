import { FLAG_ORANGE, SWELL, swellHeight, swellPath, wordmarkMetrics } from "./swell";

/**
 * The wordmark and swell line for next/og images (satori), which can't use
 * Tailwind classes or `em` sizes: everything is worked out in px.
 */
export function OgWordmark({ fontSize, color }: { fontSize: number; color: string }) {
  const { width, vCentre } = wordmarkMetrics(0);
  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", fontFamily: "Archivo Black", fontSize, lineHeight: 1, color }}>SVRF</div>
      <svg
        width={Math.round(width * fontSize)}
        height={Math.round(swellHeight * fontSize)}
        viewBox={`0 0 ${Math.round(width * 1000)} ${Math.round(swellHeight * 1000)}`}
        style={{ marginTop: Math.round(SWELL.gap * fontSize) }}
      >
        <path d={swellPath(width, vCentre)} fill="none" stroke={FLAG_ORANGE} strokeWidth={SWELL.stroke * 1000} />
      </svg>
    </div>
  );
}
