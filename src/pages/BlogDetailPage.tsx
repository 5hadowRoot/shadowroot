import { useState } from 'react';
import { ArrowLeft, Check, Printer, Share2 } from 'lucide-react';
import { MarkdownRenderer } from '../components/MarkdownRenderer';
import { formatDisplayDate, type BlogEntry } from '../lib/content';
import { Link } from '../lib/router';
import { usePageSEO } from '../lib/seo';

interface BlogDetailPageProps {
  post: BlogEntry;
}

export function BlogDetailPage({ post }: BlogDetailPageProps) {
  const [sharedFeedback, setSharedFeedback] = useState(false);

  usePageSEO({
    title: `${post.title} — ShadowRoot`,
    description: post.seoDescription || post.summary,
    path: `/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.date,
    section: post.category,
    tags: post.tags,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Blog / Notes', path: '/blog' },
      { name: post.title, path: `/blog/${post.slug}` },
    ],
  });

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: post.title, text: post.summary, url: shareUrl });
        return;
      } catch {
        // Fallback to clipboard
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

  return (
    <article className="space-y-10">
      <nav
        aria-label="Breadcrumb"
        className="no-print flex flex-wrap items-center justify-between gap-4"
      >
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#6D28D9] dark:text-[#C4B5FD] hover:text-[#5B21B6] dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Blog / Notes</span>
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

      <header className="space-y-4 border-b border-[#EAE4FC] dark:border-[#C4B5FD]/10 pb-8">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6B628D] dark:text-[#A89EC9]">
          <span className="font-semibold text-[#6D28D9] dark:text-[#C4B5FD]">{post.category}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.date} className="font-mono tabular-nums">
            {formatDisplayDate(post.date)}
          </time>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{post.readingTime} min read</span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#130F26] dark:text-[#F4F2FF] leading-tight text-balance">
          {post.title}
        </h1>

        <p className="text-base sm:text-lg text-[#524B73] dark:text-[#B9B0DC] leading-relaxed max-w-3xl">
          {post.summary}
        </p>

        {post.tags.length > 0 && (
          <p className="text-xs text-[#6B628D] dark:text-[#9D93BF]">
            Topics: {post.tags.join(' · ')}
          </p>
        )}
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_230px] gap-10 items-start">
        <div className="min-w-0">
          <MarkdownRenderer content={post.content} />
        </div>

        {post.headings.length > 0 && (
          <aside className="no-print hidden lg:block sticky top-24 space-y-3 pl-5 border-l border-[#EAE4FC] dark:border-[#C4B5FD]/12">
            <h2 className="font-display text-xs font-semibold text-[#130F26] dark:text-[#F4F2FF]">
              On This Page
            </h2>
            <ul className="space-y-2 text-[13px] leading-snug">
              {post.headings.map((h) => (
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
    </article>
  );
}
