import { useEffect, useId, useRef, useState } from 'react';
import { gsap } from 'gsap';

/* ------------------------------------------------------------------ geometry
 * The rail is a tiny git graph drawn in a fixed 400x64 viewBox: `main` runs
 * along the top, and a branch forks off, runs along the bottom, then curves
 * back up. The commit rides that last stretch from START_X to MERGE_X.
 */
const MAIN_Y = 14;
const BRANCH_Y = 50;
const START_X = 110;
const MERGE_X = 340;

/** Ease between 0 and 1 with flat ends, so the branch leaves and joins `main` tangentially. */
const smoothstep = (from: number, to: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/**
 * Branch height at a given x. The branch is a function of x (rather than a
 * bezier) so a pointer's x maps straight to a point on the line, and the
 * commit always sits exactly on the stroke with no DOM path measuring.
 */
const branchY = (x: number) =>
  MAIN_Y + (BRANCH_Y - MAIN_Y) * (smoothstep(24, 88, x) - smoothstep(230, MERGE_X, x));

/** The branch as an SVG path, sampled every 4 units from the fork to the merge. */
const BRANCH_PATH = Array.from({ length: (MERGE_X - 24) / 4 + 1 }, (_, i) => 24 + i * 4)
  .map((x, i) => `${i ? 'L' : 'M'}${x} ${branchY(x).toFixed(2)}`)
  .join(' ');

/** Pointer travel (px) below which a press counts as a click, not a drag. */
const CLICK_SLOP = 4;

type Props = {
  /** Head branch name of the pull request, shown under the graph. */
  branch: string;
  merged: boolean;
  onMergedChange: (merged: boolean) => void;
  /** Called on every frame with progress from 0 (on the branch) to 1 (in main). */
  onProgress: (progress: number) => void;
  /** Flips true once the section is on screen; triggers a one-time drag hint. */
  visible: boolean;
  /** Accessible name, e.g. "Apply the fix from zed-industries/gpui #867". */
  label: string;
  mergeLabel: string;
  undoLabel: string;
};

/**
 * MergeRail - drag a commit along its branch into `main`.
 *
 * It is a real `role="switch"` button: dragging scrubs the progress, while a
 * click, tap, Enter or Space plays the whole merge (or undoes it). Progress is
 * written straight to the DOM, so dragging never re-renders React.
 */
const MergeRail = ({
  branch,
  merged,
  onMergedChange,
  onProgress,
  visible,
  label,
  mergeLabel,
  undoLabel,
}: Props) => {
  const clipId = useId();
  const svgRef = useRef<SVGSVGElement>(null);
  const commitRef = useRef<SVGGElement>(null);
  const clipRef = useRef<SVGRectElement>(null);

  /** Tweened by GSAP and scrubbed by the pointer; single source of truth for position. */
  const progress = useRef({ value: 0 });
  /** Active drag: where it began, and whether it moved far enough to be a drag. */
  const drag = useRef<{ x: number; from: number; moved: boolean } | null>(null);
  /** Browsers fire `click` after a drag's pointerup; this swallows that one. */
  const skipClick = useRef(false);
  const [dragging, setDragging] = useState(false);

  /** Paint the current progress: commit position, lit trail, and the parent's scene. */
  const paint = () => {
    const p = progress.current.value;
    const x = START_X + p * (MERGE_X - START_X);
    commitRef.current?.setAttribute('transform', `translate(${x} ${branchY(x)})`);
    clipRef.current?.setAttribute('width', String(x));
    onProgress(p);
  };

  /** Glide to either end and commit the state. Instant under reduced motion. */
  const settle = (next: boolean) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.to(progress.current, {
      value: next ? 1 : 0,
      duration: reduce ? 0 : 0.7,
      ease: 'power3.out',
      overwrite: true,
      onUpdate: paint,
    });
    if (next !== merged) onMergedChange(next);
  };

  // One small nudge when the rail first appears, to show the commit can move.
  useEffect(() => {
    const state = progress.current;
    if (!visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.to(state, {
      value: 0.1,
      duration: 0.45,
      delay: 0.9,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: 1,
      onUpdate: paint,
    });
    return () => {
      gsap.killTweensOf(state);
    };
    // `paint` only touches refs and a stable DOM write, so it is safe to omit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    skipClick.current = false;
    gsap.killTweensOf(progress.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, from: progress.current.value, moved: false };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    const svg = svgRef.current;
    if (!d || !svg) return;
    const dx = e.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) < CLICK_SLOP) return;
      d.moved = true;
      setDragging(true);
    }
    // Convert screen px to progress along the draggable stretch of the rail.
    const track = (svg.getBoundingClientRect().width * (MERGE_X - START_X)) / 400;
    progress.current.value = Math.min(1, Math.max(0, d.from + dx / track));
    paint();
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    setDragging(false);
    if (d.moved) {
      skipClick.current = e.type === 'pointerup';
      settle(progress.current.value > 0.5);
    } else if (e.type === 'pointercancel') {
      settle(merged); // the page took over the gesture (scroll): put it back
    }
  };

  const handleClick = () => {
    if (skipClick.current) {
      skipClick.current = false;
      return;
    }
    settle(!merged);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={merged}
      aria-label={label}
      onClick={handleClick}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      className={`group block w-full touch-pan-y select-none rounded-soft px-1 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${
        dragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      <svg ref={svgRef} viewBox="0 0 400 64" className="block w-full overflow-visible" aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <rect ref={clipRef} x="0" y="-10" width={START_X} height="90" />
          </clipPath>
        </defs>

        {/* main, plus the stretch after the merge that lights up with the fix */}
        <path d={`M0 ${MAIN_Y}H400`} className="stroke-outline-variant" strokeWidth="2" />
        <path
          d={`M${MERGE_X} ${MAIN_Y}H400`}
          className="stroke-primary"
          strokeWidth="2"
          style={{ opacity: 'var(--m)' }}
        />
        <text x="400" y="34" textAnchor="end" className="fill-outline font-mono text-[11px]">
          main
        </text>

        {/* The branch: dashed where the commit has yet to go, solid behind it */}
        <path d={BRANCH_PATH} fill="none" className="stroke-outline-variant" strokeWidth="2" strokeDasharray="3 5" />
        <path d={BRANCH_PATH} fill="none" className="stroke-primary" strokeWidth="2" clipPath={`url(#${clipId})`} />

        {/* Fork point and the empty slot in main waiting for the commit */}
        <circle cx="24" cy={MAIN_Y} r="4" className="fill-outline" />
        <circle cx={MERGE_X} cy={MAIN_Y} r="7" className="fill-background stroke-outline" strokeWidth="1.5" />

        {/* The commit itself */}
        <g ref={commitRef} transform={`translate(${START_X} ${BRANCH_Y})`}>
          <circle
            r="16"
            className={`fill-primary transition-opacity duration-300 ${
              dragging ? 'opacity-25' : 'opacity-10 group-hover:opacity-20'
            }`}
          />
          <circle r="8" className="fill-primary" />
        </g>
      </svg>

      <span className="mt-2 flex items-baseline justify-between gap-4">
        <span className="min-w-0 truncate font-mono text-xs text-outline">{branch}</span>
        <span className="shrink-0 font-headline text-sm font-semibold text-primary">
          {merged ? undoLabel : mergeLabel}
        </span>
      </span>
    </button>
  );
};

export default MergeRail;
