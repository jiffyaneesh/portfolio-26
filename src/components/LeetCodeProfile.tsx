import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from '@/context/TranslationContext';

const USERNAME = 'aneesh1024';
const DAY = 86_400;

type Stats = { total: number; easy: number; medium: number; hard: number; streak: number };

/** Last known numbers, shown until the API answers (or if it never does). */
const FALLBACK: Stats = { total: 483, easy: 167, medium: 248, hard: 68, streak: 0 };

/**
 * Consecutive days with a submission, ending today or yesterday (today may
 * simply not have happened yet). Calendar keys are UTC midnights in seconds.
 */
const currentStreak = (calendar: Record<string, number>): number => {
  const today = Math.floor(Date.now() / 1000 / DAY);
  const active = new Set(Object.keys(calendar).map((s) => Math.floor(Number(s) / DAY)));
  let day = active.has(today) ? today : today - 1;
  let streak = 0;
  while (active.has(day--)) streak++;
  return streak;
};

/** LeetCode card: problems solved, split by difficulty. */
const LeetCodeProfile = () => {
  const { t } = useTranslation();
  const [stats, setStats] = useState(FALLBACK);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://leetcode-api-faisalshohag.vercel.app/${USERNAME}`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (typeof res?.totalSolved !== 'number') return;
        setStats({
          total: res.totalSolved,
          easy: res.easySolved,
          medium: res.mediumSolved,
          hard: res.hardSolved,
          streak: currentStreak(res.submissionCalendar ?? {}),
        });
      })
      .catch(() => {}); // offline or API down: keep the fallback
    return () => controller.abort();
  }, []);

  const levels = [
    { label: t('lcEasy'), value: stats.easy, shade: 'bg-primary/40' },
    { label: t('lcMedium'), value: stats.medium, shade: 'bg-primary/70' },
    { label: t('lcHard'), value: stats.hard, shade: 'bg-primary' },
  ];

  return (
    <div className="surface flex min-w-0 flex-col p-5 xl:p-6">
      <div className="flex items-baseline justify-between gap-4">
        <a
          href={`https://leetcode.com/u/${USERNAME}/`}
          target="_blank"
          rel="noopener noreferrer"
          className="card-link"
        >
          LeetCode
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        {stats.streak > 1 && (
          <span className="font-label text-sm text-outline">
            {stats.streak} {t('lcStreak')}
          </span>
        )}
      </div>

      <p className="mb-6 mt-6 flex items-baseline gap-2 font-label text-sm text-on-surface-variant">
        <span className="font-headline text-4xl font-bold tabular-nums text-on-surface">{stats.total}</span>
        {t('lcSolved')}
      </p>

      {/* Share of each difficulty, drawn to scale */}
      <div aria-hidden="true" className="mt-auto flex h-2 gap-1">
        {levels.map((l) => (
          <span key={l.label} className={`rounded-full ${l.shade}`} style={{ flexGrow: l.value }} />
        ))}
      </div>
      <dl className="mt-3 flex flex-wrap justify-between gap-x-3 font-label text-sm">
        {levels.map((l) => (
          <div key={l.label} className="flex gap-1.5">
            <dt className="text-outline">{l.label}</dt>
            <dd className="font-semibold tabular-nums text-on-surface">{l.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default LeetCodeProfile;
