import { ArrowLeft, Terminal } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { usePageSEO } from '../lib/seo';

export function NotFoundPage() {
  const { pathname } = useRouter();

  usePageSEO({
    title: '404 — ERROR: RESOURCE NOT FOUND — ShadowRoot',
    description: 'The requested ShadowRoot page could not be found.',
    path: pathname,
    noindex: true,
  });

  return (
    <div className="py-10 sm:py-16 max-w-2xl">
      <section className="sr-hud-frame rounded-xl overflow-hidden bg-[#05050A] border border-[#8B5CF6]/40 shadow-2xl">
        <div className="px-5 py-3 bg-[#0E0B1D] border-b border-[#C4B5FD]/12 flex items-center justify-between text-xs font-mono text-[#C4B5FD]">
          <span className="inline-flex items-center gap-2">
            <Terminal className="w-4 h-4 text-[#8B5CF6]" aria-hidden="true" />
            <span>ShadowRoot@archive</span>
          </span>
          <span className="text-[#9D93BF]">HTTP 404</span>
        </div>

        <div className="p-6 sm:p-8 font-mono space-y-5">
          <p className="text-xs text-[#9D93BF] break-all">$ resolve {pathname}</p>

          <h1 className="text-xl sm:text-2xl font-bold text-[#4ADE80] tracking-tight">
            ERROR: RESOURCE NOT FOUND
          </h1>

          <p className="text-sm text-[#CFC8EB] font-sans leading-relaxed">
            The requested path does not exist in this archive or may have been moved.
          </p>

          <div className="pt-3 flex flex-wrap items-center gap-3 font-sans">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold bg-[#8B5CF6] hover:bg-[#7C3AED] text-white transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>

            <Link
              to="/writeups"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-[#17132D] hover:bg-[#231B45] text-[#E5E0FA] border border-[#C4B5FD]/20 transition-colors whitespace-nowrap"
            >
              <span>Browse Writeups</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
