import { SWELL, swellHeight, swellPath, wordmarkMetrics } from "@/lib/brand/swell";

/** Matches Tailwind's `tracking-tight`. */
const TRACKING = -0.025;

/**
 * The SVRF wordmark with the swell line beneath it, the trough under the V.
 * Size it with a font-size class; the line follows. The line is Flag Orange
 * unless `lineClassName` says otherwise.
 */
export function Wordmark({ className = "", lineClassName = "text-flag" }: { className?: string; lineClassName?: string }) {
  const { width, vCentre } = wordmarkMetrics(TRACKING);
  return (
    <span className={`inline-flex flex-col font-display leading-none ${className}`}>
      <span style={{ letterSpacing: `${TRACKING}em` }}>SVRF</span>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox={`0 0 ${Math.round(width * 1000)} ${Math.round(swellHeight * 1000)}`}
        style={{ width: `${width}em`, height: `${swellHeight}em`, marginTop: `${SWELL.gap}em`, overflow: "visible" }}
        className={lineClassName}
      >
        <path d={swellPath(width, vCentre)} fill="none" stroke="currentColor" strokeWidth={SWELL.stroke * 1000} strokeLinejoin="miter" />
      </svg>
    </span>
  );
}

/**
 * The swell line on its own, as a divider: it stretches to its container's
 * width with the trough at a fixed size, `at` of the way along (0–1).
 */
export function SwellLine({ className = "text-flag", at = 0.5, size = 16 }: { className?: string; at?: number; size?: number }) {
  const stroke = SWELL.stroke * size;
  const half = SWELL.half * size;
  const depth = SWELL.depth * size;
  const bar = { height: stroke, background: "currentColor" };
  return (
    <div aria-hidden="true" className={`flex items-start ${className}`}>
      <div style={{ ...bar, flexGrow: at, flexBasis: 0 }} />
      <svg width={half * 2} height={depth + stroke * 1.5} viewBox={`0 0 ${half * 2} ${depth + stroke * 1.5}`} className="shrink-0">
        <path d={`M-1 ${stroke / 2}H0L${half} ${stroke / 2 + depth}L${half * 2} ${stroke / 2}H${half * 2 + 1}`} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinejoin="miter" />
      </svg>
      <div style={{ ...bar, flexGrow: 1 - at, flexBasis: 0 }} />
    </div>
  );
}
