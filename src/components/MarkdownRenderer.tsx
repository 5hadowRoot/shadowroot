import React, { useEffect, useState } from 'react';
import { Check, Copy, ImageOff, Maximize2, X } from 'lucide-react';
import { slugifyHeading } from '../lib/frontmatter';

interface MarkdownRendererProps {
  content: string;
  screenshots?: Record<string, string>;
}

type Block =
  | { type: 'heading'; level: 2 | 3 | 4; text: string; id: string }
  | { type: 'paragraph'; text: string }
  | { type: 'code'; language: string; code: string }
  | { type: 'image'; alt: string; src: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'blockquote'; text: string };

function parseMarkdownBlocks(markdown: string): Block[] {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks: Block[] = [];
  const seenIds = new Map<string, number>();

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const language = trimmed.slice(3).trim() || 'text';
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++; // skip closing fence
      blocks.push({ type: 'code', language, code: codeLines.join('\n') });
      continue;
    }

    // Standalone image line: ![alt](src)
    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      blocks.push({ type: 'image', alt: imgMatch[1].trim(), src: imgMatch[2].trim() });
      i++;
      continue;
    }

    // Headings
    const headingMatch = trimmed.match(/^(#{2,4})\s+(.+)$/);
    if (headingMatch) {
      const level = headingMatch[1].length as 2 | 3 | 4;
      const text = headingMatch[2].trim();
      const baseId = slugifyHeading(text) || 'section';
      const count = seenIds.get(baseId) ?? 0;
      seenIds.set(baseId, count + 1);
      const id = count === 0 ? baseId : `${baseId}-${count + 1}`;
      blocks.push({ type: 'heading', level, text, id });
      i++;
      continue;
    }

    // Blockquote
    if (trimmed.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i++;
      }
      blocks.push({ type: 'blockquote', text: quoteLines.join(' ') });
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i++;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push({ type: 'ol', items });
      continue;
    }

    // Paragraph
    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('>') &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^!\[[^\]]*\]\([^)]+\)$/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    if (paraLines.length > 0) {
      blocks.push({ type: 'paragraph', text: paraLines.join(' ') });
    }
  }

  return blocks;
}

function renderInline(text: string): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[#130F26] dark:text-[#F4F2FF]">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }

    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded text-[0.875em] font-mono bg-[#EDE8FD] text-[#5B21B6] dark:bg-[#1E173A] dark:text-[#C4B5FD]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const label = linkMatch[1];
      const href = linkMatch[2];
      const isExternal = /^https?:\/\//i.test(href);
      const isSafe = isExternal || href.startsWith('/') || href.startsWith('#');
      if (!isSafe) return <span key={idx}>{label}</span>;
      return (
        <a
          key={idx}
          href={href}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="text-[#6D28D9] dark:text-[#C4B5FD] underline decoration-[#8B5CF6]/50 underline-offset-4 hover:decoration-[#8B5CF6] transition-colors"
        >
          {label}
        </a>
      );
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

const KEYWORDS = new Set([
  'import',
  'from',
  'def',
  'return',
  'for',
  'in',
  'if',
  'else',
  'elif',
  'try',
  'except',
  'with',
  'as',
  'class',
  'const',
  'let',
  'var',
  'function',
  'async',
  'await',
  'not',
  'and',
  'or',
  'SELECT',
  'FROM',
  'WHERE',
  'AND',
  'OR',
  'True',
  'False',
  'None',
]);

function highlightTerminalLine(line: string, language: string): React.ReactNode {
  const trimmed = line.trim();
  if (trimmed.startsWith('#') || trimmed.startsWith('//')) {
    return <span className="text-[#64748B]">{line}</span>;
  }

  if (language.toLowerCase() === 'http') {
    const headerMatch = line.match(/^([A-Za-z-]+)(:\s*)(.*)$/);
    if (headerMatch) {
      return (
        <>
          <span className="text-[#C4B5FD]">{headerMatch[1]}</span>
          <span className="text-[#64748B]">{headerMatch[2]}</span>
          <span className="text-[#4ADE80]">{headerMatch[3]}</span>
        </>
      );
    }
  }

  const tokenRegex = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+(?:\.\d+)?\b)/g;
  const parts = line.split(tokenRegex);

  return parts.map((token, idx) => {
    if (!token) return null;
    if (
      (token.startsWith('"') && token.endsWith('"')) ||
      (token.startsWith("'") && token.endsWith("'"))
    ) {
      return (
        <span key={idx} className="text-[#86EFAC]">
          {token}
        </span>
      );
    }
    if (KEYWORDS.has(token)) {
      return (
        <span key={idx} className="text-[#C4B5FD] font-medium">
          {token}
        </span>
      );
    }
    if (/^\d+(?:\.\d+)?$/.test(token)) {
      return (
        <span key={idx} className="text-[#A78BFA]">
          {token}
        </span>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

function TerminalCodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="my-6 rounded-xl overflow-hidden bg-[#05050A] border border-[#8B5CF6]/30 shadow-sm">
      <div className="flex items-center justify-between px-4 py-2 bg-[#0C0B16] border-b border-[#C4B5FD]/10">
        <span className="text-xs font-mono text-[#C4B5FD] tracking-wide">
          {language.toLowerCase()}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="no-print inline-flex items-center gap-1.5 text-xs font-mono text-[#A89EC9] hover:text-white transition-colors px-2 py-1 rounded"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#4ADE80]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-[13.5px] leading-relaxed font-mono text-[#4ADE80]">
        <code>
          {code.split('\n').map((line, i) => (
            <div key={i} className="min-h-[1.25rem]">
              {highlightTerminalLine(line, language)}
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}

function ArticleScreenshot({
  src,
  alt,
  onZoom,
}: {
  src: string;
  alt: string;
  onZoom: (src: string, alt: string) => void;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <figure className="my-7 rounded-xl p-8 bg-[#EFEAFF] dark:bg-[#17132D] border border-[#DFD7FA] dark:border-[#C4B5FD]/15 flex flex-col items-center justify-center text-center gap-2">
        <ImageOff className="w-6 h-6 text-[#8B5CF6]" aria-hidden="true" />
        <figcaption className="text-sm text-[#59507A] dark:text-[#C4B5FD]">{alt}</figcaption>
      </figure>
    );
  }

  return (
    <figure className="my-7">
      <button
        type="button"
        onClick={() => onZoom(src, alt)}
        aria-label={`Click image to inspect full size: ${alt}`}
        className="group relative block w-full overflow-hidden rounded-xl border border-[#DFD7FA] dark:border-[#C4B5FD]/15 bg-[#080812] text-left cursor-zoom-in"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-auto object-cover transition-transform duration-200 group-hover:scale-[1.01]"
        />
        <span className="no-print absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#080812]/80 text-[#F4F2FF] border border-[#C4B5FD]/20 opacity-90 group-hover:opacity-100 transition-opacity">
          <Maximize2 className="w-3.5 h-3.5 text-[#C4B5FD]" aria-hidden="true" />
          <span>Inspect full size</span>
        </span>
      </button>
      {alt && (
        <figcaption className="mt-2.5 text-xs text-[#6B628D] dark:text-[#A89EC9]">
          {alt}
        </figcaption>
      )}
    </figure>
  );
}

export function MarkdownRenderer({ content, screenshots = {} }: MarkdownRendererProps) {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const blocks = parseMarkdownBlocks(content);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const resolveImageSrc = (rawSrc: string): string => {
    if (screenshots[rawSrc]) return screenshots[rawSrc];
    return rawSrc;
  };

  return (
    <>
      <div className="space-y-5 text-[15.5px] leading-[1.75] text-[#2B2446] dark:text-[#DDD8F5]">
        {blocks.map((block, index) => {
          switch (block.type) {
            case 'heading':
              if (block.level === 2) {
                return (
                  <h2
                    key={index}
                    id={block.id}
                    className="scroll-mt-24 pt-6 text-2xl font-display font-semibold tracking-tight text-[#130F26] dark:text-[#F4F2FF] border-t border-[#EAE4FC] dark:border-[#C4B5FD]/10 first:border-t-0 first:pt-0"
                  >
                    {block.text}
                  </h2>
                );
              }
              if (block.level === 3) {
                return (
                  <h3
                    key={index}
                    id={block.id}
                    className="scroll-mt-24 pt-3 text-lg font-display font-semibold text-[#130F26] dark:text-[#F4F2FF]"
                  >
                    {block.text}
                  </h3>
                );
              }
              return (
                <h4
                  key={index}
                  id={block.id}
                  className="scroll-mt-24 pt-2 text-base font-display font-semibold text-[#130F26] dark:text-[#F4F2FF]"
                >
                  {block.text}
                </h4>
              );

            case 'paragraph':
              return (
                <p key={index} className="max-w-[72ch]">
                  {renderInline(block.text)}
                </p>
              );

            case 'code':
              return (
                <TerminalCodeBlock key={index} language={block.language} code={block.code} />
              );

            case 'image':
              return (
                <ArticleScreenshot
                  key={index}
                  src={resolveImageSrc(block.src)}
                  alt={block.alt}
                  onZoom={(src, alt) => setLightbox({ src, alt })}
                />
              );

            case 'ul':
              return (
                <ul key={index} className="list-disc pl-6 space-y-2 max-w-[72ch]">
                  {block.items.map((item, i) => (
                    <li key={i}>{renderInline(item)}</li>
                  ))}
                </ul>
              );

            case 'ol':
              return (
                <ol key={index} className="list-decimal pl-6 space-y-2 max-w-[72ch]">
                  {block.items.map((item, i) => (
                    <li key={i}>{renderInline(item)}</li>
                  ))}
                </ol>
              );

            case 'blockquote':
              return (
                <blockquote
                  key={index}
                  className="my-5 rounded-xl px-5 py-4 bg-[#F3EEFF] dark:bg-[#17132D] border border-[#E2D9FB] dark:border-[#C4B5FD]/15 text-[#3B325E] dark:text-[#D5CEEE]"
                >
                  {renderInline(block.text)}
                </blockquote>
              );
          }
        })}
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#080812]/90 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl w-full flex flex-col items-center gap-3"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close image preview"
              className="self-end inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-[#17132D] text-[#F4F2FF] border border-[#C4B5FD]/25 hover:bg-[#231B45] transition-colors"
            >
              <X className="w-4 h-4" />
              <span>Close preview</span>
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              referrerPolicy="no-referrer"
              className="max-h-[82vh] w-auto max-w-full rounded-xl border border-[#C4B5FD]/20 shadow-2xl"
            />
            {lightbox.alt && (
              <p className="text-sm text-[#C4B5FD] text-center max-w-2xl">{lightbox.alt}</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
