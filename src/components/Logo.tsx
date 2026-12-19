import { useId } from "react";

const GOLD = "#f5b93a";
const INK = "#04060d";
const PAPER = "#e8ecf5";

/**
 * Circular seal: a ring with "SOFTWARE ENGINEER" over the top and the name along the bottom,
 * an "ET" monogram in the middle. Fixed colours so it reads the same in both themes.
 * `ring={false}` drops the lettering for small sizes, where it would be unreadable.
 */
export function Seal({ size, ring = true }: { size: number; ring?: boolean }) {
  const id = useId();
  const top = `${id}-top`;
  const bottom = `${id}-bottom`;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true" focusable="false" className="seal">
      <circle cx="60" cy="60" r="59" fill={INK} stroke="rgba(232,236,245,0.3)" />
      <circle cx="60" cy="60" r={ring ? 56 : 54} fill="none" stroke="rgba(232,236,245,0.5)" strokeWidth={ring ? 1 : 2} />
      <circle cx="60" cy="60" r={ring ? 33 : 42} fill="none" stroke="rgba(232,236,245,0.5)" strokeWidth={ring ? 1 : 2} />
      {ring && (
        <>
          <defs>
            <path id={top} d="M 17,60 A 43,43 0 0 1 103,60" />
            <path id={bottom} d="M 10,60 A 50,50 0 0 0 110,60" />
          </defs>
          <text fill={PAPER} fontSize="9.5" fontWeight="700" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-body)" }}>
            <textPath href={`#${top}`} startOffset="50%">
              SOFTWARE ENGINEER
            </textPath>
          </text>
          <text fill={PAPER} fontSize="9.5" fontWeight="700" letterSpacing="2" textAnchor="middle" style={{ fontFamily: "var(--font-body)" }}>
            <textPath href={`#${bottom}`} startOffset="50%">
              EDGAR TINKAMANYIRE
            </textPath>
          </text>
        </>
      )}
      <circle cx={ring ? 14 : 12} cy="60" r={ring ? 2 : 4} fill={GOLD} />
      <circle cx={ring ? 106 : 108} cy="60" r={ring ? 2 : 4} fill={GOLD} />
      <text x="60" y={ring ? 67 : 71} textAnchor="middle" fill={PAPER} fontSize={ring ? 27 : 36} fontWeight="800" style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.04em" }}>
        ET
      </text>
      <rect x={ring ? 44 : 38} y={ring ? 74 : 80} width={ring ? 32 : 44} height={ring ? 2.6 : 5} rx="1.3" fill={GOLD} />
    </svg>
  );
}

/** Header logo: compact seal plus the name and a monospace role line. */
export default function Logo() {
  return (
    <span className="logo">
      <span className="logo-mark">
        <Seal size={40} ring={false} />
      </span>
      <span className="logo-text">
        <span className="logo-name">Edgar Tinkamanyire</span>
        <span className="logo-role">software engineer</span>
      </span>
    </span>
  );
}
