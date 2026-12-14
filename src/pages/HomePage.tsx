import { ArrowRight, ArrowUpRight, Compass, Cpu, Eye, Globe, Lock, Network, Shield } from 'lucide-react';
import { CTF_CATEGORIES, SITE_CONFIG, type CTFCategory } from '../config/site';
import { ALL_BLOGS, ALL_WRITEUPS, formatDisplayDate } from '../lib/content';
import { Link } from '../lib/router';
import { usePageSEO } from '../lib/seo';
import { DiscordIcon, InstagramIcon } from '../components/BrandLogo';
import { TerminalEmptyState } from '../components/TerminalEmptyState';

const CATEGORY_META: Record<CTFCategory, { icon: typeof Globe; note: string }> = {
  Web: { icon: Globe, note: 'HTTP protocols, auth flows, and server logic' },
  OSINT: { icon: Eye, note: 'Geolocation, chronolocation, and open sources' },
  Cryptography: { icon: Lock, note: 'Ciphers, number theory, and key protocols' },
  'Forensics / DFIR': { icon: Shield, note: 'PCAP triage, memory, and file carving' },
  Miscellaneous: { icon: Compass, note: 'Scripting, logic puzzles, and automation' },
  Steganography: { icon: Cpu, note: 'Media containers, bitstreams, and metadata' },
  Networking: { icon: Network, note: 'Packet inspection, routing, and services' },
};

export function HomePage() {
  usePageSEO({
    title: 'ShadowRoot — CTF Player & Security Research Portfolio',
    description:
      'Beyond the Flags — A personal CTF portfolio, technical cybersecurity writeups, and OSINT research archive by ShadowRoot, Founding Member of FL4GHUN73RS.',
    path: '/',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  });

  // Automatically showcase the latest 3 published writeups
  const featuredWriteups = ALL_WRITEUPS.slice(0, 3);
  const latestBlogs = ALL_BLOGS.slice(0, 3);

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* 1. Hero Introduction */}
      <section
        aria-labelledby="hero-heading"
        className="sr-hud-frame sr-glass rounded-2xl p-7 sm:p-10 lg:p-12"
      >
        <div className="max-w-3xl space-y-6">
          <p className="text-sm font-mono font-medium text-[#6D28D9] dark:text-[#C4B5FD]">
            CTF Player &amp; Security Research Portfolio
          </p>

          <h1
            id="hero-heading"
            className="font-display font-bold tracking-tight text-[#130F26] dark:text-[#F4F2FF] leading-[1.08] text-balance"
            style={{ fontSize: 'clamp(2.35rem, 4.6vw, 3.75rem)' }}
          >
            Hello, I&apos;m Shadow<span className="text-[#6D28D9] dark:text-[#C4B5FD]">Root</span>.
          </h1>

          <div className="space-y-3">
            <p className="text-base sm:text-lg font-medium text-[#3B325E] dark:text-[#DDD8F5]">
              CTF Player · OSINT Enthusiast · Digital Explorer
            </p>
            <p className="font-display text-xl sm:text-2xl font-medium text-[#6D28D9] dark:text-[#C4B5FD] leading-snug text-balance">
              “Beyond the Flags — A Journey Through CTFs &amp; Cybersecurity.”
            </p>
            <p className="text-base text-[#524B73] dark:text-[#AFA6D1] max-w-2xl leading-relaxed">
              Breaking down challenges, documenting discoveries, and learning something new with
              every flag.
            </p>
          </div>

          <p className="text-sm text-[#59507A] dark:text-[#B9B0DC]">
            CTF Player <span aria-hidden="true" className="mx-1.5 text-[#8B5CF6]">·</span> OSINT
            Enthusiast <span aria-hidden="true" className="mx-1.5 text-[#8B5CF6]">·</span>{' '}
            <span className="font-medium text-[#130F26] dark:text-[#F4F2FF]">
              {SITE_CONFIG.teamAffiliation}
            </span>
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <Link
              to="/writeups"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#7C3AED] hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED] text-white transition-colors whitespace-nowrap shadow-sm"
            >
              <span>Explore Writeups</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-white/90 dark:bg-[#17132D] text-[#130F26] dark:text-[#F4F2FF] border border-[#DFD7FA] dark:border-[#C4B5FD]/20 hover:border-[#8B5CF6] transition-colors whitespace-nowrap"
            >
              <span>About Me</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Featured Writeups (Auto-populated latest 3) */}
      <section aria-labelledby="featured-writeups-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#EAE4FC] dark:border-[#C4B5FD]/10 pb-4">
          <div className="space-y-1">
            <h2
              id="featured-writeups-heading"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#130F26] dark:text-[#F4F2FF]"
            >
              Featured Writeups
            </h2>
            <p className="text-sm text-[#59507A] dark:text-[#A89EC9]">
              Automatically showcasing the latest three published challenge breakdowns.
            </p>
          </div>

          <Link
            to="/writeups"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6D28D9] dark:text-[#C4B5FD] hover:text-[#5B21B6] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>View All Writeups</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {featuredWriteups.length === 0 ? (
          <TerminalEmptyState
            scopeLabel="ShadowRoot@writeups"
            command="ls -t src/content/writeups/ | head -n 3"
            title="No writeups published yet."
            description="Your three most recent CTF challenge writeups will appear here automatically once added via GitHub Markdown."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredWriteups.map((writeup) => (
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

                  <h3 className="font-display text-lg font-semibold leading-snug text-[#130F26] dark:text-[#F4F2FF] group-hover:text-[#6D28D9] dark:group-hover:text-[#C4B5FD] transition-colors">
                    <Link to={`/writeups/${writeup.slug}`} className="focus:outline-none">
                      {writeup.title}
                    </Link>
                  </h3>

                  <p className="text-sm text-[#524B73] dark:text-[#B9B0DC] leading-relaxed line-clamp-3">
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
      </section>

      {/* 3. CTF Categories */}
      <section aria-labelledby="categories-heading" className="space-y-6">
        <div className="space-y-1 border-b border-[#EAE4FC] dark:border-[#C4B5FD]/10 pb-4">
          <h2
            id="categories-heading"
            className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#130F26] dark:text-[#F4F2FF]"
          >
            CTF Categories
          </h2>
          <p className="text-sm text-[#59507A] dark:text-[#A89EC9]">
            Browse technical writeups organized by security discipline.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CTF_CATEGORIES.map((category) => {
            const meta = CATEGORY_META[category];
            const Icon = meta.icon;
            return (
              <Link
                key={category}
                to={`/writeups?category=${encodeURIComponent(category)}`}
                className="group rounded-xl p-5 sr-glass sr-glass-interactive flex items-start justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <Icon
                      className="w-4 h-4 text-[#7C3AED] dark:text-[#C4B5FD] shrink-0"
                      aria-hidden="true"
                    />
                    <h3 className="font-display font-semibold text-base text-[#130F26] dark:text-[#F4F2FF] group-hover:text-[#6D28D9] dark:group-hover:text-[#C4B5FD] transition-colors">
                      {category}
                    </h3>
                  </div>
                  <p className="text-xs text-[#59507A] dark:text-[#A89EC9] leading-relaxed">
                    {meta.note}
                  </p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5 opacity-70 group-hover:opacity-100 transition-opacity"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. About Me Preview & Social Links */}
      <section
        aria-labelledby="about-preview-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
      >
        <div className="lg:col-span-8 rounded-xl p-6 sm:p-8 sr-glass flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <h2
              id="about-preview-heading"
              className="font-display text-2xl font-semibold tracking-tight text-[#130F26] dark:text-[#F4F2FF]"
            >
              About ShadowRoot
            </h2>
            <p className="text-sm sm:text-base text-[#4B436B] dark:text-[#CFC8EB] leading-relaxed max-w-2xl">
              A dedicated CTF player, OSINT enthusiast, and Founding Member of FL4GHUN73RS
              documenting hands-on security methodologies, reconnaissance workflows, and clear
              technical walkthroughs.
            </p>
          </div>

          <div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6D28D9] dark:text-[#C4B5FD] hover:text-[#5B21B6] dark:hover:text-white transition-colors"
            >
              <span>Read Full Profile</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-xl p-6 sm:p-8 sr-glass flex flex-col justify-between gap-5">
          <div className="space-y-1.5">
            <h2 className="font-display text-xl font-semibold tracking-tight text-[#130F26] dark:text-[#F4F2FF]">
              Connect
            </h2>
            <p className="text-sm text-[#59507A] dark:text-[#A89EC9]">
              Official social channels for ShadowRoot.
            </p>
          </div>

          <div className="space-y-2.5">
            {SITE_CONFIG.socials.map((social) => {
              const Icon = social.id === 'discord' ? DiscordIcon : InstagramIcon;
              const inner = (
                <>
                  <span className="inline-flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-[#7C3AED] dark:text-[#C4B5FD]" />
                    <span className="text-sm font-medium text-[#130F26] dark:text-[#F4F2FF]">
                      {social.label}
                    </span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#8B5CF6]" aria-hidden="true" />
                </>
              );

              if (social.url) {
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3 rounded-lg bg-[#F5F1FF] dark:bg-[#1E183B] hover:bg-[#EBE3FE] dark:hover:bg-[#28204E] transition-colors"
                  >
                    {inner}
                  </a>
                );
              }

              return (
                <Link
                  key={social.id}
                  to="/contact"
                  className="flex items-center justify-between px-4 py-3 rounded-lg bg-[#F5F1FF] dark:bg-[#1E183B] hover:bg-[#EBE3FE] dark:hover:bg-[#28204E] transition-colors"
                >
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Latest Blog / Notes */}
      <section aria-labelledby="latest-blog-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#EAE4FC] dark:border-[#C4B5FD]/10 pb-4">
          <div className="space-y-1">
            <h2
              id="latest-blog-heading"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#130F26] dark:text-[#F4F2FF]"
            >
              Latest Blog &amp; Notes
            </h2>
            <p className="text-sm text-[#59507A] dark:text-[#A89EC9]">
              Field notes, investigation methodologies, and cybersecurity fundamentals.
            </p>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6D28D9] dark:text-[#C4B5FD] hover:text-[#5B21B6] dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <span>View All Notes</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {latestBlogs.length === 0 ? (
          <TerminalEmptyState
            scopeLabel="ShadowRoot@notes"
            command="ls -t src/content/blog/"
            title="No articles published yet."
            description="Security research notes, OSINT methodologies, and field guides will appear here automatically once published in Markdown."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {latestBlogs.map((post) => (
              <article
                key={post.slug}
                className="group rounded-xl p-6 sr-glass sr-glass-interactive flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6B628D] dark:text-[#A89EC9]">
                    <span className="font-medium text-[#6D28D9] dark:text-[#C4B5FD]">
                      {post.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{formatDisplayDate(post.date)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{post.readingTime} min read</span>
                  </div>

                  <h3 className="font-display text-lg font-semibold leading-snug text-[#130F26] dark:text-[#F4F2FF] group-hover:text-[#6D28D9] dark:group-hover:text-[#C4B5FD] transition-colors">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>

                  <p className="text-sm text-[#524B73] dark:text-[#B9B0DC] leading-relaxed">
                    {post.summary}
                  </p>
                </div>

                <div className="text-xs text-[#6B628D] dark:text-[#9D93BF]">
                  {post.tags.join(' · ')}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
