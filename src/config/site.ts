export const CTF_CATEGORIES = [
  'Web',
  'OSINT',
  'Cryptography',
  'Forensics / DFIR',
  'Miscellaneous',
  'Steganography',
  'Networking',
] as const;

export type CTFCategory = (typeof CTF_CATEGORIES)[number];

export interface SocialLinkConfig {
  id: 'discord' | 'instagram';
  label: string;
  handlePlaceholder: string;
  /** Replace with your real profile or invite URL when ready */
  url: string | null;
  editHint: string;
}

/**
 * Central ShadowRoot site configuration.
 * Edit this file to set your production domain (or set VITE_SITE_URL in Netlify)
 * and replace the social placeholders with your real Discord and Instagram links.
 */
export const SITE_CONFIG = {
  brandName: 'ShadowRoot',
  tagline: 'Beyond the Flags — A Journey Through CTFs & Cybersecurity.',
  positioning: 'CTF Player & Security Research Portfolio',
  teamAffiliation: 'Founding Member of FL4GHUN73RS',
  teamName: 'FL4GHUN73RS',
  roles: ['CTF Player', 'OSINT Enthusiast', 'Digital Explorer'] as const,
  /**
   * Configurable site URL for canonical links, OpenGraph, and JSON-LD.
   * Set VITE_SITE_URL in Netlify environment variables (e.g., https://shadowroot.example)
   * so you never hardcode an unverified domain.
   */
  getSiteUrl(): string {
    const envUrl = import.meta.env.VITE_SITE_URL as string | undefined;
    if (envUrl && envUrl.trim().length > 0) {
      return envUrl.replace(/\/+$/, '');
    }
    if (typeof window !== 'undefined' && window.location?.origin) {
      return window.location.origin;
    }
    return '';
  },
  socials: [
    {
      id: 'discord',
      label: 'Discord',
      handlePlaceholder: 'discord.com/users/1424117410935476368',
      url: 'https://discord.com/users/1424117410935476368',
      editHint: 'Set your Discord URL in src/config/site.ts',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handlePlaceholder: '@shadowroot._',
      url: 'https://www.instagram.com/shadowroot._',
      editHint: 'Set your Instagram URL in src/config/site.ts',
    },
  ] as SocialLinkConfig[],
};
