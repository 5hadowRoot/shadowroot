import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Flag,
  Printer,
  Share2,
} from 'lucide-react';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import {
  formatDisplayDate,
  getAdjacentWriteups,
  getRelatedWriteups,
  type WriteupEntry,
} from '../lib/content';
import { Link } from '../lib/router';
import { usePageSEO } from '../lib/seo';

interface WriteupDetailPageProps {
  writeup: WriteupEntry;
}

export function WriteupDetailPage({ writeup }: WriteupDetailPageProps) {
  const [sharedFeedback, setSharedFeedback] = useState(false);
  const [flagCopied, setFlagCopied] = useState(false);

  const { previous, next } = getAdjacentWriteups(writeup.slug);
  const relatedWriteups = getRelatedWriteups(writeup, 3);

  usePageSEO({
    title: `${writeup.title} — ShadowRoot`,
    description: writeup.seoDescription || writeup.summary,
    path: `/writeups/${writeup.slug}`,
    type: 'article',
    publishedTime: writeup.date,
    section: writeup.category,
    tags: writeup.tags,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Writeups', path: '/writeups' },
      { name: writeup.title, path: `/writeups/${writeup.slug}` },
    ],
  });

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: writeup.title,
          text: writeup.summary,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or Web Share unavailable
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setSharedFeedback(true);
      setTimeout(() => setSharedFeedback(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleCopyFlag = async () => {
    if (!writeup.flag) return;
    try {
      await navigator.clipboard.writeText(writeup.flag);
      setFlagCopied(true);
      setTimeout(() => setFlagCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <article className="space-y-10">
      {/* Top Breadcrumb & Actions */}
      <nav
        aria-label="Breadcrumb"
        className="no-print flex flex-wrap items-center justify-between gap-4"
      >
        <Link
          to="/writeups"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#6D28D9] dark:text-[#C4B5FD] hover:text-[#5B21B6] dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Writeups</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-white dark:bg-[#17132D] text-[#2B2446] dark:text-[#E5E0FA] border border-[#E4DDFB] dark:border-[#C4B5FD]/15 hover:border-[#8B5CF6] transition-colors whitespace-nowrap"
          >
            {sharedFeedback ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#4ADE80]" aria-hidden="true" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-[#8B5CF6]" aria-hidden="true" />
                <span>Share Article</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-white dark:bg-[#17132D] text-[#2B2446] dark:text-[#E5E0FA] border border-[#E4DDFB] dark:border-[#C4B5FD]/15 hover:border-[#8B5CF6] transition-colors whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5 text-[#8B5CF6]" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </nav>

      {/* Article Header */}
      <header className="space-y-5 border-b border-[#EAE4FC] dark:border-[#C4B5FD]/10 pb-8">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6B628D] dark:text-[#A89EC9]">
          <Link
            to={`/writeups?category=${encodeURIComponent(writeup.category)}`}
            className="font-semibold text-[#6D28D9] dark:text-[#C4B5FD] hover:underline"
          >
            {writeup.category}
          </Link>
          <span aria-hidden="true">·</span>
          <span>{writeup.platform}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={writeup.date} className="font-mono tabular-nums">
            {formatDisplayDate(writeup.date)}
          </time>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{writeup.readingTime} min read</span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#130F26] dark:text-[#F4F2FF] leading-tight text-balance">
          {writeup.title}
        </h1>

        <p className="text-base sm:text-lg text-[#524B73] dark:text-[#B9B0DC] leading-relaxed max-w-3xl">
          {writeup.summary}
        </p>

        {/* Challenge Metadata Grid */}
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
          <div className="rounded-lg px-4 py-3 sr-glass">
            <dt className="text-xs text-[#6B628D] dark:text-[#9D93BF]">Platform</dt>
            <dd className="text-sm font-semibold text-[#130F26] dark:text-[#F4F2FF] mt-0.5">
              {writeup.platform}
            </dd>
          </div>
          <div className="rounded-lg px-4 py-3 sr-glass">
            <dt className="text-xs text-[#6B628D] dark:text-[#9D93BF]">Category</dt>
            <dd className="text-sm font-semibold text-[#130F26] dark:text-[#F4F2FF] mt-0.5">
              {writeup.category}
            </dd>
          </div>
          <div className="rounded-lg px-4 py-3 sr-glass">
            <dt className="text-xs text-[#6B628D] dark:text-[#9D93BF]">Published</dt>
            <dd className="text-sm font-semibold font-mono tabular-nums text-[#130F26] dark:text-[#F4F2FF] mt-0.5">
              {formatDisplayDate(writeup.date)}
            </dd>
          </div>
        </dl>

        {writeup.challengeDetails && (
          <div className="rounded-xl p-5 sr-glass space-y-1.5">
            <h2 className="font-display text-sm font-semibold text-[#6D28D9] dark:text-[#C4B5FD]">
              Challenge Overview
            </h2>
            <p className="text-sm text-[#3B325E] dark:text-[#DDD8F5] leading-relaxed">
              {writeup.challengeDetails}
            </p>
          </div>
        )}
      </header>

      {/* Mobile Table of Contents */}
      {writeup.headings.length > 0 && (
        <aside className="no-print lg:hidden rounded-xl p-5 sr-glass space-y-2.5">
          <h2 className="font-display text-sm font-semibold text-[#130F26] dark:text-[#F4F2FF]">
            On This Page
          </h2>
          <ul className="space-y-1.5 text-sm">
            {writeup.headings.map((h) => (
              <li key={h.id} className={h.level === 3 ? 'pl-4' : ''}>
                <a
                  href={`#${h.id}`}
                  className="text-[#59507A] dark:text-[#B9B0DC] hover:text-[#6D28D9] dark:hover:text-[#C4B5FD] transition-colors"
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      )}

      {/* Main Documentation Body + Sticky Desktop Table of Contents */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_230px] gap-10 items-start">
        <div className="min-w-0 space-y-10">
          <MarkdownRenderer content={writeup.content} screenshots={writeup.screenshots} />

          {/* References */}
          {writeup.references.length > 0 && (
            <section
              aria-labelledby="references-heading"
              className="pt-6 border-t border-[#EAE4FC] dark:border-[#C4B5FD]/10 space-y-3"
            >
              <h2
                id="references-heading"
                className="font-display text-xl font-semibold text-[#130F26] dark:text-[#F4F2FF]"
              >
                References &amp; Further Reading
              </h2>
              <ul className="space-y-2">
                {writeup.references.map((ref, idx) => (
                  <li key={idx}>
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-[#6D28D9] dark:text-[#C4B5FD] hover:underline"
                    >
                      <span>{ref.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Highlighted Purple Glowing Flag Card at end of writeup */}
          {writeup.flag && (
            <section
              aria-label="Captured Flag"
              className="sr-hud-frame sr-flag-card rounded-xl p-6 bg-[#17132D] border border-[#8B5CF6]/70 text-[#F4F2FF] space-y-3"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#C4B5FD]">
                  <Flag className="w-4 h-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>Captured Flag</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyFlag}
                  className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-[#251E4A] hover:bg-[#312860] text-[#E5E0FA] transition-colors whitespace-nowrap"
                >
                  {flagCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#4ADE80]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#C4B5FD]" aria-hidden="true" />
                      <span>Copy Flag</span>
                    </>
                  )}
                </button>
              </div>
              <p className="font-mono text-sm sm:text-base text-[#E9D5FF] break-all leading-relaxed select-all">
                {writeup.flag}
              </p>
            </section>
          )}
        </div>

        {/* Sticky Desktop TOC */}
        {writeup.headings.length > 0 && (
          <aside className="no-print hidden lg:block sticky top-24 space-y-3 pl-5 border-l border-[#EAE4FC] dark:border-[#C4B5FD]/12">
            <h2 className="font-display text-xs font-semibold text-[#130F26] dark:text-[#F4F2FF]">
              On This Page
            </h2>
            <ul className="space-y-2 text-[13px] leading-snug">
              {writeup.headings.map((h) => (
                <li key={h.id} className={h.level === 3 ? 'pl-3' : ''}>
                  <a
                    href={`#${h.id}`}
                    className="block text-[#59507A] dark:text-[#A89EC9] hover:text-[#6D28D9] dark:hover:text-[#C4B5FD] transition-colors"
                  >
                    {h.text}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>

      {/* Previous / Next Navigation */}
      {(previous || next) && (
        <nav
          aria-label="Adjacent writeups"
          className="no-print pt-8 border-t border-[#EAE4FC] dark:border-[#C4B5FD]/10 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <div>
            {previous && (
              <Link
                to={`/writeups/${previous.slug}`}
                className="group block h-full rounded-xl p-5 sr-glass sr-glass-interactive space-y-1.5"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[#6B628D] dark:text-[#A89EC9]">
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Previous Writeup</span>
                </span>
                <p className="font-display text-sm font-semibold text-[#130F26] dark:text-[#F4F2FF] group-hover:text-[#6D28D9] dark:group-hover:text-[#C4B5FD] transition-colors">
                  {previous.title}
                </p>
              </Link>
            )}
          </div>
          <div>
            {next && (
              <Link
                to={`/writeups/${next.slug}`}
                className="group block h-full rounded-xl p-5 sr-glass sr-glass-interactive space-y-1.5 sm:text-right"
              >
                <span className="inline-flex items-center gap-1.5 text-xs text-[#6B628D] dark:text-[#A89EC9] sm:justify-end">
                  <span>Next Writeup</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <p className="font-display text-sm font-semibold text-[#130F26] dark:text-[#F4F2FF] group-hover:text-[#6D28D9] dark:group-hover:text-[#C4B5FD] transition-colors">
                  {next.title}
                </p>
              </Link>
            )}
          </div>
        </nav>
      )}

      {/* Related Writeups from the Same Category (up to 3) */}
      {relatedWriteups.length > 0 && (
        <section
          aria-labelledby="related-writeups-heading"
          className="no-print pt-8 border-t border-[#EAE4FC] dark:border-[#C4B5FD]/10 space-y-5"
        >
          <h2
            id="related-writeups-heading"
            className="font-display text-xl font-semibold text-[#130F26] dark:text-[#F4F2FF]"
          >
            Related Writeups in This Category
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedWriteups.map((rel) => (
              <article
                key={rel.slug}
                className="group rounded-xl p-5 sr-glass sr-glass-interactive flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="text-xs text-[#6B628D] dark:text-[#A89EC9]">
                    <span className="font-medium text-[#6D28D9] dark:text-[#C4B5FD]">
                      {rel.category}
                    </span>{' '}
                    · {rel.platform}
                  </div>
                  <h3 className="font-display text-base font-semibold leading-snug text-[#130F26] dark:text-[#F4F2FF] group-hover:text-[#6D28D9] dark:group-hover:text-[#C4B5FD] transition-colors">
                    <Link to={`/writeups/${rel.slug}`}>{rel.title}</Link>
                  </h3>
                </div>
                <div className="flex items-center justify-between text-xs text-[#6B628D] dark:text-[#9D93BF]">
                  <span className="font-mono tabular-nums">{formatDisplayDate(rel.date)}</span>
                  <Link to={`/writeups/${rel.slug}`} aria-label={rel.title}>
                    <ArrowUpRight className="w-4 h-4 text-[#8B5CF6]" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
