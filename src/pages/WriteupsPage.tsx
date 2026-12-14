import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Search, Shield, X } from 'lucide-react';
import { TerminalEmptyState } from '../components/TerminalEmptyState';
import { CTF_CATEGORIES, type CTFCategory } from '../config/site';
import {
  ALL_WRITEUPS,
  TRYHACKME_PLATFORM,
  formatDisplayDate,
  getOtherWriteupPlatforms,
  isTryHackMePlatform,
} from '../lib/content';
import { Link, useRouter } from '../lib/router';
import { usePageSEO } from '../lib/seo';

export function WriteupsPage() {
  const { search } = useRouter();

  const otherPlatforms = useMemo(() => getOtherWriteupPlatforms(), []);

  const initialCategory = useMemo<CTFCategory | 'All'>(() => {
    const params = new URLSearchParams(search);
    const cat = params.get('category');
    if (cat && (CTF_CATEGORIES as readonly string[]).includes(cat)) {
      return cat as CTFCategory;
    }
    return 'All';
  }, [search]);

  const initialPlatform = useMemo<string>(() => {
    const params = new URLSearchParams(search);
    const plat = params.get('platform');
    if (!plat) return 'All';
    if (isTryHackMePlatform(plat)) return TRYHACKME_PLATFORM;
    const matchedOther = otherPlatforms.find(
      (p) => p.toLowerCase() === plat.trim().toLowerCase()
    );
    return matchedOther ?? 'All';
  }, [search, otherPlatforms]);

  const [selectedCategory, setSelectedCategory] = useState<CTFCategory | 'All'>(initialCategory);
  const [selectedPlatform, setSelectedPlatform] = useState<string>(initialPlatform);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setSelectedPlatform(initialPlatform);
  }, [initialPlatform]);

  usePageSEO({
    title:
      selectedPlatform === TRYHACKME_PLATFORM
        ? 'TryHackMe Writeups — ShadowRoot'
        : 'CTF Writeups — ShadowRoot',
    description:
      'Browse technical CTF writeups and dedicated TryHackMe walkthroughs across Web, OSINT, Cryptography, Forensics / DFIR, Steganography, Networking, and Miscellaneous challenges.',
    path: '/writeups',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Writeups', path: '/writeups' },
    ],
  });

  const filteredWriteups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_WRITEUPS.filter((item) => {
      // Independent platform filter
      if (selectedPlatform === TRYHACKME_PLATFORM) {
        if (!isTryHackMePlatform(item.platform)) return false;
      } else if (selectedPlatform !== 'All') {
        if (item.platform.trim().toLowerCase() !== selectedPlatform.toLowerCase()) {
          return false;
        }
      }

      // Independent category filter
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }

      // Independent search query
      if (!q) return true;
      const haystack = [item.title, item.platform, item.category, item.summary, item.tags.join(' ')]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedPlatform, selectedCategory, query]);

  const isTryHackMeActive = selectedPlatform === TRYHACKME_PLATFORM;
  const hasActiveFilters =
    selectedPlatform !== 'All' || selectedCategory !== 'All' || query.trim().length > 0;

  const resetAllFilters = () => {
    setSelectedPlatform('All');
    setSelectedCategory('All');
    setQuery('');
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3 border-b border-[#EAE4FC] dark:border-[#C4B5FD]/10 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#130F26] dark:text-[#F4F2FF]">
          CTF Writeups
        </h1>
        <p className="text-base text-[#524B73] dark:text-[#AFA6D1] max-w-2xl">
          Technical challenge breakdowns, analytical walkthroughs, and forensic investigations.
        </p>
      </header>

      {/* Search, Platform Filter (with Dedicated TryHackMe Option), & Category Filter */}
      <div className="space-y-5">
        <div className="relative max-w-md">
          <Search
            className="w-4 h-4 text-[#6B628D] dark:text-[#A89EC9] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter writeups by title, platform, or topic..."
            aria-label="Filter writeups by title, platform, or topic"
            className="w-full h-10 pl-10 pr-9 rounded-lg text-sm bg-white dark:bg-[#17132D] text-[#130F26] dark:text-[#F4F2FF] placeholder:text-[#7A719C] dark:placeholder:text-[#8E84B3] border border-[#DFD7FA] dark:border-[#C4B5FD]/15 focus:border-[#8B5CF6] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#6B628D] dark:text-[#A89EC9] hover:text-[#130F26] dark:hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Platform Filter Row */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#6B628D] dark:text-[#9D93BF]">Platform</p>
          <div
            role="group"
            aria-label="Filter writeups by platform"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              onClick={() => setSelectedPlatform('All')}
              aria-pressed={selectedPlatform === 'All'}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                selectedPlatform === 'All'
                  ? 'bg-[#7C3AED] dark:bg-[#8B5CF6] text-white'
                  : 'bg-white dark:bg-[#17132D] text-[#4B436B] dark:text-[#C4B5FD] border border-[#E4DDFB] dark:border-[#C4B5FD]/15 hover:border-[#8B5CF6]'
              }`}
            >
              All Platforms
            </button>

            {/* Dedicated TryHackMe Platform Filter (always visible, distinct futuristic hacker styling) */}
            <button
              type="button"
              onClick={() => setSelectedPlatform(TRYHACKME_PLATFORM)}
              aria-pressed={isTryHackMeActive}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold font-mono transition-all whitespace-nowrap ${
                isTryHackMeActive
                  ? 'bg-[#17132D] text-[#4ADE80] border border-[#8B5CF6] shadow-[0_0_20px_-4px_rgba(139,92,246,0.65)] ring-1 ring-[#4ADE80]/30'
                  : 'bg-[#F3EEFF] dark:bg-[#130F28] text-[#5B21B6] dark:text-[#E5E0FA] border border-[#8B5CF6]/45 hover:border-[#8B5CF6] hover:shadow-[0_0_16px_-6px_rgba(139,92,246,0.45)]'
              }`}
            >
              <Shield
                className={`w-3.5 h-3.5 shrink-0 ${
                  isTryHackMeActive
                    ? 'text-[#4ADE80]'
                    : 'text-[#7C3AED] dark:text-[#C4B5FD]'
                }`}
                aria-hidden="true"
              />
              <span>TryHackMe</span>
            </button>

            {/* Dynamic buttons for any other platforms found in published Markdown frontmatter */}
            {otherPlatforms.map((platform) => {
              const active = selectedPlatform === platform;
              return (
                <button
                  key={platform}
                  type="button"
                  onClick={() => setSelectedPlatform(platform)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#7C3AED] dark:bg-[#8B5CF6] text-white'
                      : 'bg-white dark:bg-[#17132D] text-[#4B436B] dark:text-[#C4B5FD] border border-[#E4DDFB] dark:border-[#C4B5FD]/15 hover:border-[#8B5CF6]'
                  }`}
                >
                  {platform}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Row */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#6B628D] dark:text-[#9D93BF]">Category</p>
          <div
            role="group"
            aria-label="Filter writeups by category"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              aria-pressed={selectedCategory === 'All'}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                selectedCategory === 'All'
                  ? 'bg-[#7C3AED] dark:bg-[#8B5CF6] text-white'
                  : 'bg-white dark:bg-[#17132D] text-[#4B436B] dark:text-[#C4B5FD] border border-[#E4DDFB] dark:border-[#C4B5FD]/15 hover:border-[#8B5CF6]'
              }`}
            >
              All Categories
            </button>

            {CTF_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#7C3AED] dark:bg-[#8B5CF6] text-white'
                      : 'bg-white dark:bg-[#17132D] text-[#4B436B] dark:text-[#C4B5FD] border border-[#E4DDFB] dark:border-[#C4B5FD]/15 hover:border-[#8B5CF6]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dedicated TryHackMe Section Banner when selected */}
      {isTryHackMeActive && (
        <section
          aria-label="TryHackMe Writeups Section"
          className="sr-hud-frame rounded-xl p-5 sm:p-6 sr-glass flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#7C3AED] dark:text-[#4ADE80]" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold text-[#130F26] dark:text-[#F4F2FF]">
                TryHackMe Writeups
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#524B73] dark:text-[#B9B0DC]">
              Showing writeups automatically matched by TryHackMe frontmatter metadata.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedPlatform('All')}
            className="self-start sm:self-auto px-3.5 py-2 rounded-lg text-xs font-medium bg-white dark:bg-[#211A40] text-[#2B2446] dark:text-[#E5E0FA] border border-[#DFD7FA] dark:border-[#C4B5FD]/18 hover:border-[#8B5CF6] transition-colors whitespace-nowrap shrink-0"
          >
            Show All Platforms
          </button>
        </section>
      )}

      {/* Writeups Grid or Polished Futuristic Empty States */}
      {filteredWriteups.length === 0 ? (
        isTryHackMeActive ? (
          <TerminalEmptyState
            scopeLabel="ShadowRoot@writeups:tryhackme"
            command="ls src/content/writeups/ --platform=TryHackMe"
            title="No TryHackMe writeups published yet."
            description="Room walkthroughs and lab writeups tagged with TryHackMe in their Markdown frontmatter will appear automatically in this dedicated section once pushed to GitHub."
            hint='Frontmatter field: platform: "TryHackMe"'
            action={
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center px-4 py-2 rounded-lg text-xs font-medium bg-[#7C3AED] dark:bg-[#8B5CF6] text-white hover:bg-[#6D28D9] transition-colors whitespace-nowrap"
              >
                Reset Filters
              </button>
            }
          />
        ) : ALL_WRITEUPS.length === 0 ? (
          <TerminalEmptyState
            scopeLabel="ShadowRoot@writeups"
            command="ls src/content/writeups/"
            title="No writeups published yet."
            description="Technical CTF writeups will appear here automatically as Markdown entries are added and pushed to the repository."
            hint="Template: src/content/_templates/writeup-template.md -> src/content/writeups/<slug>/index.md"
            action={
              hasActiveFilters ? (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="inline-flex items-center px-4 py-2 rounded-lg text-xs font-medium bg-[#7C3AED] dark:bg-[#8B5CF6] text-white hover:bg-[#6D28D9] transition-colors whitespace-nowrap"
                >
                  Reset Filters
                </button>
              ) : undefined
            }
          />
        ) : (
          <TerminalEmptyState
            scopeLabel="ShadowRoot@writeups"
            command={`find writeups --platform="${selectedPlatform}" --category="${selectedCategory}"`}
            title="No writeups match your current filters."
            description="Try clearing the search query or switching back to All Platforms and All Categories."
            action={
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex items-center px-4 py-2 rounded-lg text-xs font-medium bg-[#7C3AED] dark:bg-[#8B5CF6] text-white hover:bg-[#6D28D9] transition-colors whitespace-nowrap"
              >
                Reset Filters
              </button>
            }
          />
        )
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWriteups.map((writeup) => (
            <article
              key={writeup.slug}
              className="group rounded-xl p-6 sr-glass sr-glass-interactive flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6B628D] dark:text-[#A89EC9]">
                  <span className="font-medium text-[#6D28D9] dark:text-[#C4B5FD]">
                    {writeup.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{writeup.platform}</span>
                </div>

                <h2 className="font-display text-lg font-semibold leading-snug text-[#130F26] dark:text-[#F4F2FF] group-hover:text-[#6D28D9] dark:group-hover:text-[#C4B5FD] transition-colors">
                  <Link to={`/writeups/${writeup.slug}`}>{writeup.title}</Link>
                </h2>

                <p className="text-sm text-[#524B73] dark:text-[#B9B0DC] leading-relaxed">
                  {writeup.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#EFEAFF] dark:border-[#C4B5FD]/10 flex items-center justify-between text-xs text-[#6B628D] dark:text-[#9D93BF]">
                <span className="font-mono tabular-nums">
                  {formatDisplayDate(writeup.date)} · {writeup.readingTime} min read
                </span>
                <Link
                  to={`/writeups/${writeup.slug}`}
                  aria-label={writeup.title}
                  className="text-[#7C3AED] dark:text-[#C4B5FD] group-hover:translate-x-0.5 transition-transform"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
