import { AppWindow, Globe, Minus, Square, X } from 'lucide-react';
import { SiZedindustries } from 'react-icons/si';
import type { OpenSourceContribution, Patch } from '@/data/content';

/*
 * Small recreations of the bug each pull request fixed.
 *
 * Every scene is pure CSS driven by one inherited custom property, `--m`:
 * 0 is the behaviour before the fix, 1 is after it. MergeRail moves `--m` every
 * frame, so the bug heals in step with the drag and nothing here re-renders.
 *
 * Scenes are decorative (`aria-hidden` on the stage); the caption beneath the
 * stage carries the same information as text.
 */

/** Visible before the fix, gone by the halfway point. */
const FADE_OUT = { opacity: 'calc(1 - var(--m) * 2)' };
/** Hidden until the halfway point, fully visible after the fix. */
const FADE_IN = { opacity: 'calc(var(--m) * 2 - 1)' };

/**
 * zed-industries/gpui#867: Linux could not match Zed's notifications to the
 * app, so they showed a generic icon and were grouped under "Other".
 */
const NotificationScene = () => (
  <div className="flex h-full flex-col font-sans bg-[radial-gradient(120%_120%_at_85%_0%,#34507a,#1b2740_55%,#111827)]">
    <div className="flex h-7 shrink-0 items-center justify-center bg-black/45 text-xs font-semibold text-white/90">
      20:30
    </div>

    <div className="m-auto w-[86%] max-w-[320px] rounded-2xl bg-[#26282d] p-3 shadow-floating">
      {/* Group heading: both names share one grid cell and crossfade */}
      <div className="grid px-1 pb-2 text-sm font-bold text-white/90">
        <span className="[grid-area:1/1]" style={FADE_OUT}>
          Other
        </span>
        <span className="[grid-area:1/1]" style={FADE_IN}>
          Zed
        </span>
      </div>

      <div className="flex items-center gap-3 rounded-xl bg-white/[0.08] p-3">
        <div className="grid h-11 w-11 shrink-0">
          <span
            className="flex items-center justify-center rounded-xl bg-white/10 text-white/45 [grid-area:1/1]"
            style={FADE_OUT}
          >
            <AppWindow size={22} />
          </span>
          <span
            className="flex items-center justify-center rounded-xl bg-[#084ccf] text-white [grid-area:1/1]"
            style={{ ...FADE_IN, transform: 'scale(calc(0.7 + var(--m) * 0.3))' }}
          >
            <SiZedindustries size={22} />
          </span>
        </div>
        <div className="min-w-0 leading-snug">
          <p className="text-sm font-semibold text-white">New message</p>
          <p className="truncate text-[13px] text-white/65">The agent has replied</p>
        </div>
      </div>
    </div>
  </div>
);

/**
 * browser-use/browser-use#5475: BROWSER_USE_HEADLESS was ignored by the
 * library, so on a machine with a display a browser window opened anyway.
 */
const HeadlessScene = () => (
  <div className="relative h-full bg-[#0b0d12] p-4 font-mono text-[12px] leading-6 text-white/85 sm:text-[13px]">
    <p>
      <span className="text-white/40">$ </span>export BROWSER_USE_HEADLESS=true
    </p>
    <p>
      <span className="text-white/40">$ </span>python agent.py
    </p>
    <span className="mt-1 inline-block h-4 w-2 bg-white/70" />

    {/* The uninvited window: sinks and shrinks away as the fix lands */}
    <div
      className="absolute bottom-4 right-4 flex h-[62%] w-[74%] flex-col overflow-hidden rounded-xl bg-[#e9ebf0] font-sans text-[#3a3f4b] shadow-floating"
      style={{
        opacity: 'calc((1 - var(--m)) * 1.6)',
        transform: 'translateY(calc(var(--m) * 40%)) scale(calc(1 - var(--m) * 0.25))',
      }}
    >
      <div className="flex h-8 shrink-0 items-center gap-2 bg-[#d3d7e0] px-3">
        <Globe size={13} />
        <span className="flex-1 truncate text-xs font-semibold">Chromium</span>
        <Minus size={13} />
        <Square size={10} />
        <X size={13} />
      </div>
      <div className="mx-3 mt-3 h-6 rounded-full bg-white px-3 text-xs leading-6 text-[#6b7280]">about:blank</div>
    </div>
  </div>
);

/**
 * Default scene: the lines that mattered in the diff. Merging strikes out the
 * old ones and brings in the new. Needs nothing but data, so a new pull request
 * never needs its own drawing.
 */
const PatchScene = ({ file, removed, added }: Patch) => (
  <div className="flex h-full flex-col bg-[#0b0d12] font-mono text-[12px] leading-6 text-white/85 sm:text-[13px]">
    <p className="shrink-0 truncate border-b border-white/10 px-5 py-2.5 text-white/55">{file}</p>
    <div className="my-auto overflow-hidden px-5 py-3">
      {removed.map((line, i) => (
        <p key={i} className="flex gap-3" style={{ opacity: 'calc(1 - var(--m) * 0.6)' }}>
          <span className="text-[#ff8f9c]">-</span>
          {/* The strike is a background line that grows across the text */}
          <span
            className="truncate whitespace-pre"
            style={{
              background: 'linear-gradient(#ff8f9c, #ff8f9c) 0 55% / calc(var(--m) * 100%) 1px no-repeat',
            }}
          >
            {line}
          </span>
        </p>
      ))}
      {added.map((line, i) => (
        <p
          key={i}
          className="flex gap-3"
          style={{ opacity: 'var(--m)', transform: 'translateX(calc((1 - var(--m)) * 24px))' }}
        >
          <span className="text-[#6ee7b7]">+</span>
          <span className="truncate whitespace-pre text-[#d6ffec]">{line}</span>
        </p>
      ))}
    </div>
  </div>
);

/** Hand-drawn scenes, by the name used in the contribution data. */
const DRAWN = {
  notification: NotificationScene,
  headless: HeadlessScene,
};

/** BugScene: a drawn scene when the PR names one, otherwise its patch. */
const BugScene = ({ scene }: { scene: OpenSourceContribution['scene'] }) => {
  if (typeof scene === 'object') return <PatchScene {...scene} />;
  const Drawn = DRAWN[scene];
  return <Drawn />;
};

export default BugScene;
