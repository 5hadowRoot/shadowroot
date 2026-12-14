import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Link } from '../lib/router';
import { usePageSEO } from '../lib/seo';
import { DiscordIcon, InstagramIcon } from '../components/BrandLogo';

const FOCUS_DOMAINS = [
  {
    area: 'OSINT & Digital Investigations',
    detail:
      'Geolocation, chronolocation, open-source pivoting, and structured evidence verification.',
  },
  {
    area: 'Web Application Security',
    detail: 'HTTP protocol inspection, authentication analysis, caching mechanics, and code auditing.',
  },
  {
    area: 'Forensics & DFIR',
    detail: 'Packet capture triage, binary signature inspection, log correlation, and artifact recovery.',
  },
  {
    area: 'Cryptography & Puzzles',
    detail: 'Studying classical and modern primitives, encoding layers, and clean Python automation.',
  },
];

export function AboutPage() {
  usePageSEO({
    title: 'About Me — ShadowRoot',
    description:
      'Learn about ShadowRoot — CTF Player, OSINT Enthusiast, Digital Explorer, and Founding Member of FL4GHUN73RS.',
    path: '/about',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Me', path: '/about' },
    ],
  });

  return (
    <div className="space-y-12 max-w-3xl">
      <header className="space-y-3 border-b border-[#EAE4FC] dark:border-[#C4B5FD]/10 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#130F26] dark:text-[#F4F2FF]">
          About Me
        </h1>
        <p className="text-base text-[#524B73] dark:text-[#AFA6D1]">
          CTF player, OSINT enthusiast, and Founding Member of FL4GHUN73RS.
        </p>
      </header>

      {/* Introduction */}
      <section aria-labelledby="about-intro" className="space-y-4">
        <h2
          id="about-intro"
          className="font-display text-2xl font-semibold tracking-tight text-[#130F26] dark:text-[#F4F2FF]"
        >
          Introduction
        </h2>
        <p className="text-[15.5px] leading-relaxed text-[#2B2446] dark:text-[#DDD8F5]">
          I go by <strong className="font-semibold text-[#130F26] dark:text-white">ShadowRoot</strong> — a
          CTF player, OSINT enthusiast, and digital explorer documenting technical challenge
          walkthroughs and security research notes.
        </p>
        <p className="text-[15.5px] leading-relaxed text-[#4B436B] dark:text-[#C4BCE0]">
          My focus sits at the intersection of curiosity and disciplined analysis: digging into how
          web services, network protocols, and digital footprints fit together, then turning complex
          investigations into clear, reproducible writeups that others can learn from.
        </p>
      </section>

      {/* My CTF Journey */}
      <section
        aria-labelledby="about-journey"
        className="space-y-4 pt-6 border-t border-[#EAE4FC] dark:border-[#C4B5FD]/10"
      >
        <h2
          id="about-journey"
          className="font-display text-2xl font-semibold tracking-tight text-[#130F26] dark:text-[#F4F2FF]"
        >
          My CTF Journey
        </h2>
        <p className="text-[15.5px] leading-relaxed text-[#2B2446] dark:text-[#DDD8F5]">
          What started as an interest in solving security puzzles quickly evolved into a habit of
          methodical exploration. Each challenge—whether tracing open-source clues, inspecting raw
          HTTP traffic, or examining artifacts in a capture—teaches a sharper way to ask questions
          and test assumptions.
        </p>
        <p className="text-[15.5px] leading-relaxed text-[#4B436B] dark:text-[#C4BCE0]">
          Every flag represents a problem dismantled piece by piece. Documenting both the dead ends
          and the final breakthrough strengthens technical intuition and moves the focus beyond
          capturing strings toward truly understanding how systems behave under pressure.
        </p>
      </section>

      {/* Skills & Interests */}
      <section
        aria-labelledby="about-skills"
        className="space-y-5 pt-6 border-t border-[#EAE4FC] dark:border-[#C4B5FD]/10"
      >
        <h2
          id="about-skills"
          className="font-display text-2xl font-semibold tracking-tight text-[#130F26] dark:text-[#F4F2FF]"
        >
          Skills &amp; Interests
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FOCUS_DOMAINS.map((item) => (
            <div key={item.area} className="rounded-xl p-5 sr-glass space-y-2">
              <h3 className="font-display text-base font-semibold text-[#130F26] dark:text-[#F4F2FF]">
                {item.area}
              </h3>
              <p className="text-sm text-[#524B73] dark:text-[#B9B0DC] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FL4GHUN73RS — Founding Member */}
      <section
        aria-labelledby="about-team"
        className="space-y-4 pt-6 border-t border-[#EAE4FC] dark:border-[#C4B5FD]/10"
      >
        <h2
          id="about-team"
          className="font-display text-2xl font-semibold tracking-tight text-[#130F26] dark:text-[#F4F2FF]"
        >
          FL4GHUN73RS — Founding Member
        </h2>
        <div className="sr-hud-frame rounded-xl p-6 sr-glass space-y-4">
          <p className="text-[15.5px] leading-relaxed text-[#2B2446] dark:text-[#DDD8F5]">
            As a{' '}
            <strong className="font-semibold text-[#130F26] dark:text-white">
              Founding Member of FL4GHUN73RS
            </strong>
            , I collaborate with teammates on Capture The Flag challenges, share reconnaissance
            notes, and build structured technical writeups together.
          </p>
          <div>
            <a
              href="https://fl4ghunt3rs.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-[#7C3AED] hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED] text-white transition-colors whitespace-nowrap"
            >
              <span>Visit FL4GHUN73RS</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Social Links */}
      <section
        aria-labelledby="about-social"
        className="space-y-4 pt-6 border-t border-[#EAE4FC] dark:border-[#C4B5FD]/10"
      >
        <h2
          id="about-social"
          className="font-display text-2xl font-semibold tracking-tight text-[#130F26] dark:text-[#F4F2FF]"
        >
          Social Links
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SITE_CONFIG.socials.map((social) => {
            const Icon = social.id === 'discord' ? DiscordIcon : InstagramIcon;
            if (social.url) {
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl p-5 sr-glass sr-glass-interactive flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-[#7C3AED] dark:text-[#C4B5FD]" />
                    <span className="font-display font-semibold text-[#130F26] dark:text-[#F4F2FF]">
                      {social.label}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8B5CF6]" aria-hidden="true" />
                </a>
              );
            }
            return (
              <Link
                key={social.id}
                to="/contact"
                className="rounded-xl p-5 sr-glass sr-glass-interactive flex items-center justify-between gap-3"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-[#7C3AED] dark:text-[#C4B5FD] shrink-0" />
                    <span className="font-display font-semibold text-sm text-[#130F26] dark:text-[#F4F2FF]">
                      {social.label}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-[#6B628D] dark:text-[#A89EC9] truncate">
                    {social.handlePlaceholder}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#8B5CF6] shrink-0" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
