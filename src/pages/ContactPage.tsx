import { ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { usePageSEO } from '../lib/seo';
import { DiscordIcon, InstagramIcon } from '../components/BrandLogo';

export function ContactPage() {
  usePageSEO({
    title: 'Contact — ShadowRoot',
    description: 'Official social channels (Discord and Instagram) for ShadowRoot.',
    path: '/contact',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  });

  return (
    <div className="space-y-8 max-w-2xl">
      <header className="space-y-3 border-b border-[#EAE4FC] dark:border-[#C4B5FD]/10 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#130F26] dark:text-[#F4F2FF]">
          Contact
        </h1>
        <p className="text-base text-[#524B73] dark:text-[#AFA6D1]">
          Reach out via official social channels only.
        </p>
      </header>

      <section aria-labelledby="social-channels-heading" className="space-y-4">
        <h2
          id="social-channels-heading"
          className="font-display text-xl font-semibold text-[#130F26] dark:text-[#F4F2FF]"
        >
          Social Channels
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SITE_CONFIG.socials.map((social) => {
            const Icon = social.id === 'discord' ? DiscordIcon : InstagramIcon;
            const configured = Boolean(social.url);

            return (
              <div
                key={social.id}
                className="rounded-xl p-6 sr-glass sr-glass-interactive flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#EDE8FD] dark:bg-[#231B45] text-[#6D28D9] dark:text-[#C4B5FD]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#130F26] dark:text-[#F4F2FF]">
                    {social.label}
                  </h3>
                  {!configured && (
                    <p className="text-xs font-mono text-[#6B628D] dark:text-[#A89EC9] break-words">
                      {social.handlePlaceholder}
                    </p>
                  )}
                </div>

                {configured && social.url ? (
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-[#7C3AED] hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED] text-white transition-colors"
                  >
                    <span>Open {social.label}</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <p className="text-xs text-[#6D28D9] dark:text-[#C4B5FD] font-medium">
                    Editable Placeholder — Link Not Set
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {SITE_CONFIG.socials.some((s) => !s.url) && (
          <p className="text-xs font-mono text-[#6B628D] dark:text-[#9D93BF] pt-2">
            Update your actual Discord and Instagram links in src/config/site.ts before deploying to
            production.
          </p>
        )}
      </section>
    </div>
  );
}
