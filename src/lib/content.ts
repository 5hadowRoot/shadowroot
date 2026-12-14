import { CTF_CATEGORIES, type CTFCategory } from '../config/site';
import {
  calculateReadingTime,
  extractHeadings,
  parseFrontmatter,
  stripMarkdownForSearch,
  type TocHeading,
} from './frontmatter';

export interface ReferenceItem {
  label: string;
  url: string;
}

export interface WriteupEntry {
  slug: string;
  title: string;
  date: string;
  platform: string;
  category: CTFCategory;
  summary: string;
  seoDescription: string;
  challengeDetails: string;
  tags: string[];
  flag?: string;
  references: ReferenceItem[];
  content: string;
  headings: TocHeading[];
  readingTime: number;
  screenshots: Record<string, string>;
  draft: boolean;
}

export interface BlogEntry {
  slug: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  seoDescription: string;
  tags: string[];
  content: string;
  headings: TocHeading[];
  readingTime: number;
  draft: boolean;
}

export interface AchievementEntry {
  slug: string;
  competition: string;
  rank: string;
  date: string;
  description: string;
  draft: boolean;
}

export interface PlatformEntry {
  slug: string;
  name: string;
  summary: string;
  platformUrl: string;
  profileUrl: string | null;
  profilePlaceholder: string;
  focusAreas: string[];
  order: number;
  draft: boolean;
}

export interface SearchResultItem {
  id: string;
  type: 'writeup' | 'blog' | 'achievement' | 'platform';
  title: string;
  subtitle: string;
  snippet: string;
  category: string;
  url: string;
  /** Lowercased haystack strictly excluding any CTF flags */
  haystack: string;
}

// Vite build-time content collection globs (auto-updates when new .md files are pushed to GitHub)
const rawWriteups = import.meta.glob('../content/writeups/*/index.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const rawWriteupImages = import.meta.glob(
  '../content/writeups/*/screenshots/*.{png,jpg,jpeg,webp,gif,svg}',
  {
    import: 'default',
    eager: true,
  }
) as Record<string, string>;

const rawBlogs = import.meta.glob('../content/blog/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const rawAchievements = import.meta.glob('../content/achievements/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const rawPlatforms = import.meta.glob('../content/platforms/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value.trim() : fallback;
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === 'string' && item.trim().length > 0);
}

function asReferences(value: unknown): ReferenceItem[] {
  if (!Array.isArray(value)) return [];
  const refs: ReferenceItem[] = [];
  for (const item of value) {
    if (item && typeof item === 'object') {
      const record = item as Record<string, unknown>;
      const label = asString(record.label);
      const url = asString(record.url);
      if (label && url && /^https?:\/\//i.test(url)) {
        refs.push({ label, url });
      }
    }
  }
  return refs;
}

function isValidCategory(value: string): value is CTFCategory {
  return (CTF_CATEGORIES as readonly string[]).includes(value);
}

function extractWriteupSlug(filePath: string): string {
  const match = filePath.match(/\/writeups\/([^/]+)\/index\.md$/);
  return match ? match[1] : '';
}

function extractFileSlug(filePath: string): string {
  const match = filePath.match(/\/([^/]+)\.md$/);
  return match ? match[1] : '';
}

function collectWriteupScreenshots(slug: string): Record<string, string> {
  const map: Record<string, string> = {};
  const marker = `/writeups/${slug}/screenshots/`;
  for (const [imgPath, resolvedUrl] of Object.entries(rawWriteupImages)) {
    const idx = imgPath.indexOf(marker);
    if (idx !== -1) {
      const filename = imgPath.slice(idx + marker.length);
      map[`./screenshots/${filename}`] = resolvedUrl;
      map[`screenshots/${filename}`] = resolvedUrl;
    }
  }
  return map;
}

function loadWriteups(): WriteupEntry[] {
  const entries: WriteupEntry[] = [];

  for (const [filePath, raw] of Object.entries(rawWriteups)) {
    const slug = extractWriteupSlug(filePath);
    if (!slug || slug.startsWith('_')) continue;

    const { data, content } = parseFrontmatter(raw);
    if (data.draft === true) continue;

    const title = asString(data.title);
    const date = asString(data.date);
    const platform = asString(data.platform);
    const rawCategory = asString(data.category);
    const summary = asString(data.summary);

    if (!title || !date || !platform || !isValidCategory(rawCategory)) {
      continue;
    }

    entries.push({
      slug,
      title,
      date,
      platform,
      category: rawCategory,
      summary,
      seoDescription: asString(data.seoDescription, summary),
      challengeDetails: asString(data.challengeDetails),
      tags: asStringArray(data.tags),
      flag: asString(data.flag) || undefined,
      references: asReferences(data.references),
      content,
      headings: extractHeadings(content),
      readingTime: calculateReadingTime(content),
      screenshots: collectWriteupScreenshots(slug),
      draft: false,
    });
  }

  return entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

function loadBlogs(): BlogEntry[] {
  const entries: BlogEntry[] = [];

  for (const [filePath, raw] of Object.entries(rawBlogs)) {
    const fileSlug = extractFileSlug(filePath);
    if (!fileSlug || fileSlug.startsWith('_')) continue;

    const { data, content } = parseFrontmatter(raw);
    if (data.draft === true) continue;

    const title = asString(data.title);
    const date = asString(data.date);
    const category = asString(data.category, 'Methodology');
    const summary = asString(data.summary);
    const slug = asString(data.slug, fileSlug);

    if (!title || !date) continue;

    entries.push({
      slug,
      title,
      date,
      category,
      summary,
      seoDescription: asString(data.seoDescription, summary),
      tags: asStringArray(data.tags),
      content,
      headings: extractHeadings(content),
      readingTime: calculateReadingTime(content),
      draft: false,
    });
  }

  return entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

function loadAchievements(): AchievementEntry[] {
  const entries: AchievementEntry[] = [];

  for (const [filePath, raw] of Object.entries(rawAchievements)) {
    const slug = extractFileSlug(filePath);
    if (!slug || slug.startsWith('_')) continue;

    const { data } = parseFrontmatter(raw);
    if (data.draft === true) continue;

    const competition = asString(data.competition);
    const rank = asString(data.rank);
    const date = asString(data.date);
    const description = asString(data.description);

    if (!competition || !rank || !date) continue;

    entries.push({
      slug,
      competition,
      rank,
      date,
      description,
      draft: false,
    });
  }

  return entries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

function loadPlatforms(): PlatformEntry[] {
  const entries: PlatformEntry[] = [];

  for (const [filePath, raw] of Object.entries(rawPlatforms)) {
    const slug = extractFileSlug(filePath);
    if (!slug || slug.startsWith('_')) continue;

    const { data } = parseFrontmatter(raw);
    if (data.draft === true) continue;

    const name = asString(data.name);
    const summary = asString(data.summary);
    const platformUrl = asString(data.platformUrl);
    if (!name) continue;

    const rawProfileUrl = asString(data.profileUrl);
    const validProfileUrl =
      rawProfileUrl && /^https?:\/\//i.test(rawProfileUrl) ? rawProfileUrl : null;

    entries.push({
      slug,
      name,
      summary,
      platformUrl,
      profileUrl: validProfileUrl,
      profilePlaceholder: asString(data.profilePlaceholder, ''),
      focusAreas: asStringArray(data.focusAreas),
      order: Number(data.order) || 99,
      draft: false,
    });
  }

  return entries.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}

export const ALL_WRITEUPS: WriteupEntry[] = loadWriteups();
export const ALL_BLOGS: BlogEntry[] = loadBlogs();
export const ALL_ACHIEVEMENTS: AchievementEntry[] = loadAchievements();
export const ALL_PLATFORMS: PlatformEntry[] = loadPlatforms();

export function getWriteupBySlug(slug: string): WriteupEntry | undefined {
  return ALL_WRITEUPS.find((w) => w.slug === slug);
}

export function getAdjacentWriteups(slug: string): {
  previous: WriteupEntry | null;
  next: WriteupEntry | null;
} {
  const index = ALL_WRITEUPS.findIndex((w) => w.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index < ALL_WRITEUPS.length - 1 ? ALL_WRITEUPS[index + 1] : null,
    next: index > 0 ? ALL_WRITEUPS[index - 1] : null,
  };
}

export function getRelatedWriteups(writeup: WriteupEntry, limit = 3): WriteupEntry[] {
  return ALL_WRITEUPS.filter(
    (item) => item.category === writeup.category && item.slug !== writeup.slug
  ).slice(0, limit);
}

export const TRYHACKME_PLATFORM = 'TryHackMe';

/**
 * Automatically identifies TryHackMe writeups from Markdown frontmatter platform metadata
 * (handles variations such as "TryHackMe", "Try Hack Me", "tryhackme", or "THM").
 */
export function isTryHackMePlatform(platform: string): boolean {
  const normalized = platform.trim().toLowerCase().replace(/[\s_-]+/g, '');
  return normalized === 'tryhackme' || normalized === 'thm';
}

/**
 * Returns distinct non-TryHackMe platform names discovered from published writeups,
 * sorted alphabetically so platform filters stay automatic without hardcoding.
 */
export function getOtherWriteupPlatforms(): string[] {
  const seen = new Map<string, string>();
  for (const writeup of ALL_WRITEUPS) {
    if (isTryHackMePlatform(writeup.platform)) continue;
    const key = writeup.platform.trim().toLowerCase();
    if (key && !seen.has(key)) {
      seen.set(key, writeup.platform.trim());
    }
  }
  return Array.from(seen.values()).sort((a, b) => a.localeCompare(b));
}

export function getBlogBySlug(slug: string): BlogEntry | undefined {
  return ALL_BLOGS.find((b) => b.slug === slug);
}

/**
 * Static global search index across Writeups, Blog/Notes, Achievements, and Platforms.
 * Explicitly strips and excludes CTF flags so flags never leak into search results or snippets.
 */
export function buildSearchIndex(): SearchResultItem[] {
  const items: SearchResultItem[] = [];

  for (const w of ALL_WRITEUPS) {
    let safeBody = stripMarkdownForSearch(w.content);
    if (w.flag) {
      safeBody = safeBody.split(w.flag).join('');
    }
    const safeSnippet = w.summary || safeBody.slice(0, 140);
    items.push({
      id: `writeup:${w.slug}`,
      type: 'writeup',
      title: w.title,
      subtitle: `${w.platform} · ${w.category}`,
      snippet: safeSnippet,
      category: w.category,
      url: `/writeups/${w.slug}`,
      haystack: [w.title, w.platform, w.category, w.summary, w.tags.join(' '), safeBody.slice(0, 1200)]
        .join(' ')
        .toLowerCase(),
    });
  }

  for (const b of ALL_BLOGS) {
    const safeBody = stripMarkdownForSearch(b.content);
    items.push({
      id: `blog:${b.slug}`,
      type: 'blog',
      title: b.title,
      subtitle: b.category,
      snippet: b.summary || safeBody.slice(0, 140),
      category: b.category,
      url: `/blog/${b.slug}`,
      haystack: [b.title, b.category, b.summary, b.tags.join(' '), safeBody.slice(0, 1200)]
        .join(' ')
        .toLowerCase(),
    });
  }

  for (const a of ALL_ACHIEVEMENTS) {
    items.push({
      id: `achievement:${a.slug}`,
      type: 'achievement',
      title: a.competition,
      subtitle: `${a.rank} · ${a.date}`,
      snippet: a.description,
      category: 'Achievement',
      url: '/achievements',
      haystack: [a.competition, a.rank, a.date, a.description].join(' ').toLowerCase(),
    });
  }

  for (const p of ALL_PLATFORMS) {
    items.push({
      id: `platform:${p.slug}`,
      type: 'platform',
      title: p.name,
      subtitle: p.focusAreas.join(' · '),
      snippet: p.summary,
      category: 'CTF Platform',
      url: '/platforms',
      haystack: [p.name, p.summary, p.focusAreas.join(' ')].join(' ').toLowerCase(),
    });
  }

  return items;
}

export const GLOBAL_SEARCH_INDEX: SearchResultItem[] = buildSearchIndex();

export function formatDisplayDate(isoDate: string): string {
  const parsed = new Date(isoDate + 'T00:00:00');
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed);
}
