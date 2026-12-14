import { ExternalLink, Server } from 'lucide-react';
import { ALL_PLATFORMS } from '../lib/content';
import { usePageSEO } from '../lib/seo';

export function PlatformsPage() {
  usePageSEO({
    title: 'CTF Platforms — ShadowRoot',
    description:
      'Capture The Flag training arenas and security research platforms used by ShadowRoot.',
    path: '/platforms',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'CTF Platforms', path: '/platforms' },
    ],
  });

  return (
    <div className="space-y-8">
      <header className="space-y-3 border-b border-[#EAE4FC] dark:border-[#C4B5FD]/10 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#130F26] dark:text-[#F4F2FF]">
          CTF Platforms
        </h1>
        <p className="text-base text-[#524B73] dark:text-[#AFA6D1] max-w-2xl">
          Training grounds and competition arenas.
        </p>
      </header>

      {ALL_PLATFORMS.length === 0 ? (
        <div className="rounded-xl p-8 sr-glass text-sm text-[#59507A] dark:text-[#B9B0DC]">
          No platforms configured yet. Add Markdown files inside src/content/platforms/.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ALL_PLATFORMS.map((platform) => (
            <article
              key={platform.slug}
              className="rounded-xl p-6 sr-glass sr-glass-interactive flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#EDE8FD] dark:bg-[#231B45] flex items-center justify-center text-[#6D28D9] dark:text-[#C4B5FD] shrink-0">
                      <Server className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h2 className="font-display text-xl font-semibold text-[#130F26] dark:text-[#F4F2FF]">
                      {platform.name}
                    </h2>
                  </div>

                  {platform.platformUrl && (
                    <a
                      href={platform.platformUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#6D28D9] dark:text-[#C4B5FD] hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>Visit Platform</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <p className="text-sm text-[#524B73] dark:text-[#B9B0DC] leading-relaxed">
                  {platform.summary}
                </p>

                {platform.focusAreas.length > 0 && (
                  <p className="text-xs text-[#6B628D] dark:text-[#A89EC9]">
                    <span className="font-medium text-[#3B325E] dark:text-[#DDD8F5]">
                      Focus Areas:
                    </span>{' '}
                    {platform.focusAreas.join(' · ')}
                  </p>
                )}
              </div>

              {(platform.profileUrl || platform.profilePlaceholder) && (
                <div className="pt-4 border-t border-[#EFEAFF] dark:border-[#C4B5FD]/10">
                  {platform.profileUrl ? (
                    <a
                      href={platform.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6D28D9] dark:text-[#C4B5FD] hover:underline"
                    >
                      <span>View Profile</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="text-xs font-mono text-[#7A719C] dark:text-[#9D93BF] break-words">
                      {platform.profilePlaceholder}
                    </p>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
