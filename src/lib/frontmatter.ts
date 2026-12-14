export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface ParsedMarkdown {
  data: Record<string, unknown>;
  content: string;
}

function unquote(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseScalar(raw: string): unknown {
  const trimmed = raw.trim();
  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;
  if (trimmed === 'null' || trimmed === '~') return null;
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
    const inner = trimmed.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(',').map((item) => unquote(item));
  }
  return unquote(trimmed);
}

/**
 * Lightweight, zero-dependency YAML frontmatter parser tailored for
 * Markdown content collections (supports scalars, string lists, and object lists).
 */
export function parseFrontmatter(rawMarkdown: string): ParsedMarkdown {
  const normalized = rawMarkdown.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { data: {}, content: normalized.trim() };
  }

  const endIdx = normalized.indexOf('\n---', 4);
  if (endIdx === -1) {
    return { data: {}, content: normalized.trim() };
  }

  const frontmatterBlock = normalized.slice(4, endIdx);
  const content = normalized.slice(endIdx + 4).replace(/^\n+/, '');
  const lines = frontmatterBlock.split('\n');

  const data: Record<string, unknown> = {};
  let currentKey: string | null = null;
  let currentList: unknown[] | null = null;
  let currentListObj: Record<string, string> | null = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) {
      continue;
    }

    // Object property nested inside a list item (e.g., "    url: https://...")
    const nestedObjMatch = line.match(/^\s{4,}([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (nestedObjMatch && currentListObj) {
      currentListObj[nestedObjMatch[1]] = unquote(nestedObjMatch[2]);
      continue;
    }

    // List item (either "- value" or "- key: value")
    const listMatch = line.match(/^\s*-\s+(.*)$/);
    if (listMatch && currentKey) {
      if (!currentList) {
        currentList = [];
        data[currentKey] = currentList;
      }
      const itemBody = listMatch[1].trim();
      const kvInList = itemBody.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
      if (kvInList) {
        currentListObj = { [kvInList[1]]: unquote(kvInList[2]) };
        currentList.push(currentListObj);
      } else {
        currentListObj = null;
        currentList.push(unquote(itemBody));
      }
      continue;
    }

    // Top-level key: value
    const topMatch = line.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
    if (topMatch) {
      const key = topMatch[1];
      const rest = topMatch[2].trim();
      currentList = null;
      currentListObj = null;
      if (rest === '') {
        currentKey = key;
        data[key] = [];
      } else {
        currentKey = key;
        data[key] = parseScalar(rest);
      }
    }
  }

  return { data, content };
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, '')
    .replace(/[^a-z0-9\u0900-\u097F\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function extractHeadings(markdown: string): TocHeading[] {
  const headings: TocHeading[] = [];
  const lines = markdown.split('\n');
  let inCodeBlock = false;
  const seenIds = new Map<string, number>();

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length as 2 | 3;
      const text = match[2].trim();
      const baseId = slugifyHeading(text) || 'section';
      const count = seenIds.get(baseId) ?? 0;
      seenIds.set(baseId, count + 1);
      const id = count === 0 ? baseId : `${baseId}-${count + 1}`;
      headings.push({ id, text, level });
    }
  }

  return headings;
}

export function calculateReadingTime(markdown: string): number {
  const plainText = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_~\-|]/g, ' ');
  const words = plainText.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 210));
}

export function stripMarkdownForSearch(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~\-|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
