import { Award } from 'lucide-react';
import { ALL_ACHIEVEMENTS, formatDisplayDate } from '../lib/content';
import { usePageSEO } from '../lib/seo';

export function AchievementsPage() {
  usePageSEO({
    title: 'Achievements — ShadowRoot',
    description:
      'Verified Capture The Flag competition placements and security milestones recorded by ShadowRoot.',
    path: '/achievements',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Achievements', path: '/achievements' },
    ],
  });

  return (
    <div className="space-y-8">
      <header className="space-y-3 border-b border-[#EAE4FC] dark:border-[#C4B5FD]/10 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#130F26] dark:text-[#F4F2FF]">
          Achievements
        </h1>
        <p className="text-base text-[#524B73] dark:text-[#AFA6D1] max-w-2xl">
          Verified CTF placements and competition milestones.
        </p>
      </header>

      {ALL_ACHIEVEMENTS.length === 0 ? (
        <section className="sr-hud-frame rounded-xl p-8 sm:p-10 sr-glass max-w-2xl space-y-4">
          <div className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#EDE8FD] dark:bg-[#231B45] text-[#6D28D9] dark:text-[#C4B5FD]">
            <Award className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="font-display text-xl font-semibold text-[#130F26] dark:text-[#F4F2FF]">
            Milestones in Progress
          </h2>
          <p className="text-sm sm:text-base text-[#524B73] dark:text-[#B9B0DC] leading-relaxed">
            No fabricated rankings or placeholder victories are displayed here. Competition
            placements will appear automatically as verified Markdown records are added to the
            repository.
          </p>
          <p className="text-xs font-mono text-[#6D28D9] dark:text-[#C4B5FD]">
            Add a real competition file inside src/content/achievements/ to publish your first
            entry.
          </p>
        </section>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ALL_ACHIEVEMENTS.map((item) => (
            <article
              key={item.slug}
              className="rounded-xl p-6 sr-glass sr-glass-interactive space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B628D] dark:text-[#A89EC9]">
                  <span className="font-semibold text-[#6D28D9] dark:text-[#C4B5FD]">
                    {item.rank}
                  </span>
                  <time dateTime={item.date} className="font-mono tabular-nums">
                    {formatDisplayDate(item.date)}
                  </time>
                </div>
                <h2 className="font-display text-xl font-semibold text-[#130F26] dark:text-[#F4F2FF]">
                  {item.competition}
                </h2>
                <p className="text-sm text-[#524B73] dark:text-[#B9B0DC] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
