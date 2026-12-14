import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  Award,
  BookOpen,
  FileCode2,
  Home,
  Mail,
  Menu,
  Moon,
  Search,
  Server,
  Sun,
  User,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useApp } from '../context/AppContext';
import { Link, useRouter } from '../lib/router';
import { BrandLogo, DiscordIcon, InstagramIcon } from './BrandLogo';
import { GlobalSearch } from './GlobalSearch';

interface LayoutProps {
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { path: '/', label: 'Home', icon: Home, exact: true },
  { path: '/writeups', label: 'Writeups', icon: FileCode2, exact: false },
  { path: '/achievements', label: 'Achievements', icon: Award, exact: true },
  { path: '/about', label: 'About Me', icon: User, exact: true },
  { path: '/platforms', label: 'CTF Platforms', icon: Server, exact: true },
  { path: '/blog', label: 'Blog / Notes', icon: BookOpen, exact: false },
  { path: '/contact', label: 'Contact', icon: Mail, exact: true },
];

export function Layout({ children }: LayoutProps) {
  const { theme, toggleTheme } = useApp();
  const { pathname } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const isNavActive = (path: string, exact: boolean) => {
    if (exact) return pathname === path;
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSocialLinks = () => (
    <div className="flex items-center gap-2">
      {SITE_CONFIG.socials.map((social) => {
        const Icon = social.id === 'discord' ? DiscordIcon : InstagramIcon;
        if (social.url) {
          return (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#59507A] dark:text-[#C4B5FD] hover:text-[#6D28D9] dark:hover:text-white hover:bg-[#EDE8FD] dark:hover:bg-[#231B45] transition-colors"
            >
              <Icon className="w-4 h-4" />
            </a>
          );
        }
        return (
          <Link
            key={social.id}
            to="/contact"
            aria-label={`${social.label} — link pending configuration`}
            title={`${social.label} (link pending configuration)`}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#59507A] dark:text-[#C4B5FD] hover:text-[#6D28D9] dark:hover:text-white hover:bg-[#EDE8FD] dark:hover:bg-[#231B45] transition-colors"
          >
            <Icon className="w-4 h-4" />
          </Link>
        );
      })}
    </div>
  );

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between px-4 py-5">
      <div>
        <div className="px-2 pb-6 border-b border-[#EAE4FC] dark:border-[#C4B5FD]/10">
          <Link to="/" className="inline-flex items-center focus-visible:rounded-lg">
            <BrandLogo />
          </Link>
        </div>

        <nav aria-label="Primary Navigation" className="mt-5 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isNavActive(item.path, item.exact);
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={active ? 'page' : undefined}
                className={`relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#8B5CF6]/14 text-[#6D28D9] dark:bg-[#8B5CF6]/20 dark:text-[#F4F2FF] ring-1 ring-inset ring-[#8B5CF6]/30'
                    : 'text-[#4F4670] dark:text-[#B9B0DC] hover:text-[#130F26] dark:hover:text-white hover:bg-[#EFEAFF]/70 dark:hover:bg-[#231B45]/70'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    active ? 'text-[#7C3AED] dark:text-[#C4B5FD]' : 'opacity-80'
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-5 border-t border-[#EAE4FC] dark:border-[#C4B5FD]/10 space-y-4">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          className="w-full inline-flex items-center justify-center gap-2 h-10 px-3 rounded-lg text-xs font-medium bg-[#F3EEFF] dark:bg-[#211A40] text-[#2B2446] dark:text-[#E5E0FA] border border-[#E2D9FB] dark:border-[#C4B5FD]/12 hover:border-[#8B5CF6]/50 transition-colors whitespace-nowrap"
        >
          {theme === 'dark' ? (
            <>
              <Sun className="w-3.5 h-3.5 text-[#C4B5FD]" aria-hidden="true" />
              <span>Switch to Light Mode</span>
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5 text-[#6D28D9]" aria-hidden="true" />
              <span>Switch to Dark Mode</span>
            </>
          )}
        </button>

        <div className="flex items-center justify-between px-1">
          {renderSocialLinks()}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen sr-bg-grid overflow-x-clip">
      {/* Desktop Fixed Glassmorphic Sidebar */}
      <aside className="no-print hidden lg:block lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 sr-glass z-30 border-r border-[#E4DDFB] dark:border-[#C4B5FD]/12">
        {sidebarContent}
      </aside>

      {/* Mobile Compact Header (56px height, <= 15% mobile sticky cap) */}
      <header className="no-print lg:hidden sticky top-0 z-40 h-14 sr-glass border-b border-[#E4DDFB] dark:border-[#C4B5FD]/12 px-4 flex items-center justify-between gap-3">
        <Link to="/" className="inline-flex items-center">
          <BrandLogo compact />
        </Link>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMobileSearchOpen((v) => !v)}
            aria-label="Search site"
            aria-expanded={mobileSearchOpen}
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#3B325E] dark:text-[#E2DCFA] hover:bg-[#EFEAFF] dark:hover:bg-[#231B45] transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#3B325E] dark:text-[#E2DCFA] hover:bg-[#EFEAFF] dark:hover:bg-[#231B45] transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Expandable Search Panel */}
      {mobileSearchOpen && (
        <div className="no-print lg:hidden px-4 py-3 sr-glass border-b border-[#E4DDFB] dark:border-[#C4B5FD]/12">
          <GlobalSearch autoFocus onResultSelect={() => setMobileSearchOpen(false)} />
        </div>
      )}

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="no-print lg:hidden fixed inset-0 z-50 flex">
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-[#080812]/65 backdrop-blur-xs"
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Primary Navigation"
            className="relative w-72 max-w-[84vw] h-full bg-[#FAF8FF] dark:bg-[#0D0A1B] border-r border-[#E4DDFB] dark:border-[#C4B5FD]/15 shadow-2xl flex flex-col"
          >
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="absolute top-3 right-3 inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#59507A] dark:text-[#C4B5FD] hover:bg-[#EFEAFF] dark:hover:bg-[#231B45]"
            >
              <X className="w-5 h-5" />
            </button>
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="lg:pl-64 print-full min-h-screen flex flex-col">
        {/* Desktop Global Search Utility Bar */}
        <div className="no-print hidden lg:flex items-center justify-between px-10 py-4 border-b border-[#EAE4FC]/80 dark:border-[#C4B5FD]/8 bg-[#F8F6FF]/75 dark:bg-[#080812]/72 backdrop-blur-md sticky top-0 z-20">
          <GlobalSearch />
        </div>

        <main className="flex-1 w-full max-w-[1120px] mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-12">
          {children}
        </main>

        {/* Footer */}
        <footer className="no-print mt-16 border-t border-[#E6E0FA] dark:border-[#C4B5FD]/10 bg-white/55 dark:bg-[#0C0919]/75">
          <div className="max-w-[1120px] mx-auto px-5 sm:px-8 lg:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Link
                  to="/"
                  className="font-display font-bold text-sm tracking-tight text-[#130F26] dark:text-[#F4F2FF]"
                >
                  Shadow<span className="text-[#6D28D9] dark:text-[#C4B5FD]">Root</span>
                </Link>
                <span aria-hidden="true" className="text-[#A89EC9]">·</span>
                <span className="text-xs text-[#59507A] dark:text-[#C4B5FD]">
                  {SITE_CONFIG.teamAffiliation}
                </span>
              </div>
              <p className="text-xs text-[#7A719C] dark:text-[#8E84B3]">
                © {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.
              </p>
            </div>

            <div className="flex items-center gap-4">
              {renderSocialLinks()}
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#EFEAFF] dark:bg-[#1A1434] text-[#2B2446] dark:text-[#E2DCFA] hover:bg-[#E4DBFB] dark:hover:bg-[#251D4A] transition-colors whitespace-nowrap"
              >
                <ArrowUp className="w-3.5 h-3.5 text-[#8B5CF6]" aria-hidden="true" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
