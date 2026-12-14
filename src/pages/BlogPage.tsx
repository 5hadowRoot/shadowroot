import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { TerminalEmptyState } from '../components/TerminalEmptyState';
import { ALL_BLOGS, formatDisplayDate } from '../lib/content';
import { Link } from '../lib/router';
import { usePageSEO } from '../lib/seo';

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  usePageSEO({
    title: 'Blog & Notes — ShadowRoot',
    description:
      'Cybersecurity notes, OSINT methodologies, and CTF documentation workflows by ShadowRoot.',
    path: '/blog',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog / Notes', path: '/blog' },
    ],
  });

  const categories = useMemo(() => {
    const set = new Set<string>();
    for (const post of ALL_BLOGS) set.add(post.category);
    return Array.from(set);
  }, []);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_BLOGS.filter((post) => {
      if (selectedCategory !== 'All' && post.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [post.title, post.category, post.summary, post.tags.join(' ')]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, query]);

  return (
    <div className="space-y-8">
      <header className="space-y-3 border-b border-[#EAE4FC] dark:border-[#C4B5FD]/10 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#130F26] dark:text-[#F4F2FF]">
          Blog &amp; Notes
        </h1>
        <p className="text-base text-[#524B73] dark:text-[#AFA6D1] max-w-2xl">
          Research methodology, OSINT techniques, and practical cybersecurity study notes.
        </p>
      </header>

      {/* Search & Category Controls */}
      {ALL_BLOGS.length > 0 && (
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search
              className="w-4 h-4 text-[#6B628D] dark:text-[#A89EC9] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles by title, tag, or topic..."
              aria-label="Search articles by title, tag, or topic"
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

          <div
            role="group"
            aria-label="Filter articles by category"
            className="flex flex-wrap gap-2"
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
              All Topics
            </button>

            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#7C3AED] dark:bg-[#8B5CF6] text-white'
                      : 'bg-white dark:bg-[#17132D] text-[#4B436B] dark:text-[#C4B5FD] border border-[#E4DDFB] dark:border-[#C4B5FD]/15 hover:border-[#8B5CF6]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Blog Cards or Futuristic Terminal Empty State */}
      {ALL_BLOGS.length === 0 ? (
        <TerminalEmptyState
          scopeLabel="ShadowRoot@notes"
          command="ls src/content/blog/"
          title="No articles published yet."
          description="Cybersecurity research notes, OSINT methodologies, and study guides will appear here automatically when Markdown files are pushed to the repository."
          hint="Template: src/content/_templates/blog-template.md -> src/content/blog/<slug>.md"
        />
      ) : filteredPosts.length === 0 ? (
        <TerminalEmptyState
          scopeLabel="ShadowRoot@notes"
          command={`grep -i "${query || selectedCategory}" src/content/blog/`}
          title="No articles match your current search."
          description="Try a different keyword or reset the topic filter to view all published notes."
          action={
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setQuery('');
              }}
              className="inline-flex items-center px-4 py-2 rounded-lg text-xs font-medium bg-[#7C3AED] dark:bg-[#8B5CF6] text-white hover:bg-[#6D28D9] transition-colors whitespace-nowrap"
            >
              Reset Filters
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="group rounded-xl p-6 sr-glass sr-glass-interactive flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6B628D] dark:text-[#A89EC9]">
                  <span className="font-medium text-[#6D28D9] dark:text-[#C4B5FD]">
                    {post.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.date} className="font-mono tabular-nums">
                    {formatDisplayDate(post.date)}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{post.readingTime} min read</span>
                </div>

                <h2 className="font-display text-xl font-semibold leading-snug text-[#130F26] dark:text-[#F4F2FF] group-hover:text-[#6D28D9] dark:group-hover:text-[#C4B5FD] transition-colors">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="text-sm text-[#524B73] dark:text-[#B9B0DC] leading-relaxed">
                  {post.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#EFEAFF] dark:border-[#C4B5FD]/10 flex items-center justify-between gap-3 text-xs text-[#6B628D] dark:text-[#9D93BF]">
                <span className="truncate">{post.tags.join(' · ')}</span>
                <Link to={`/blog/${post.slug}`} aria-label={post.title} className="shrink-0">
                  <ArrowUpRight className="w-4 h-4 text-[#8B5CF6]" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
