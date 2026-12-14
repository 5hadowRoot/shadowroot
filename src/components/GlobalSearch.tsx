import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { GLOBAL_SEARCH_INDEX, type SearchResultItem } from '../lib/content';
import { useRouter } from '../lib/router';

interface GlobalSearchProps {
  onResultSelect?: () => void;
  autoFocus?: boolean;
}

const TYPE_LABELS: Record<SearchResultItem['type'], string> = {
  writeup: 'Writeup',
  blog: 'Blog / Note',
  achievement: 'Achievement',
  platform: 'CTF Platform',
};

export function GlobalSearch({ onResultSelect, autoFocus = false }: GlobalSearchProps) {
  const { navigate } = useRouter();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const terms = q.split(/\s+/).filter(Boolean);
    return GLOBAL_SEARCH_INDEX.filter((item) =>
      terms.every((term) => item.haystack.includes(term))
    ).slice(0, 10);
  }, [query]);

  useEffect(() => {
    setActiveIndex(results.length > 0 ? 0 : -1);
  }, [results]);

  const handleSelect = (item: SearchResultItem) => {
    setOpen(false);
    setQuery('');
    navigate(item.url);
    onResultSelect?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setOpen(true);
      return;
    }

    if (e.key === 'Escape') {
      setOpen(false);
      inputRef.current?.blur();
      return;
    }

    if (results.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (e.key === 'Enter' && activeIndex >= 0 && results[activeIndex]) {
      e.preventDefault();
      handleSelect(results[activeIndex]);
    }
  };

  const showDropdown = open && query.trim().length > 0;

  return (
    <div ref={containerRef} className="relative w-full max-w-xl">
      <div className="relative flex items-center">
        <Search
          className="w-4 h-4 text-[#6B628D] dark:text-[#A89EC9] absolute left-3.5 pointer-events-none"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={showDropdown}
          aria-controls={listboxId}
          aria-autocomplete="list"
          aria-activedescendant={
            showDropdown && activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined
          }
          aria-label="Search writeups, notes, achievements, and platforms"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search writeups, notes, achievements, platforms..."
          className="w-full h-10 pl-10 pr-9 rounded-lg text-sm bg-white/90 dark:bg-[#141029]/90 text-[#130F26] dark:text-[#F4F2FF] placeholder:text-[#7A719C] dark:placeholder:text-[#8E84B3] border border-[#DFD7FA] dark:border-[#C4B5FD]/15 focus:border-[#8B5CF6] focus:outline-none transition-colors"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            aria-label="Clear search"
            className="absolute right-2 p-1.5 rounded-md text-[#6B628D] dark:text-[#A89EC9] hover:text-[#130F26] dark:hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {showDropdown && (
        <div
          id={listboxId}
          role="listbox"
          className="absolute left-0 right-0 mt-2 rounded-xl overflow-hidden shadow-2xl z-50 bg-white dark:bg-[#110D22] border border-[#DDD4FA] dark:border-[#8B5CF6]/30"
        >
          <div className="px-4 py-2 border-b border-[#EDE8FD] dark:border-[#C4B5FD]/10 flex items-center justify-between text-xs text-[#6B628D] dark:text-[#A89EC9]">
            <span className="font-mono tabular-nums">
              {results.length} {results.length === 1 ? 'result' : 'results'}
            </span>
            <span className="font-mono text-[11px] opacity-75">↑↓ · Enter · Esc</span>
          </div>

          {results.length === 0 ? (
            <div className="px-4 py-6 text-sm text-center text-[#6B628D] dark:text-[#A89EC9]">
              No matching entries found.
            </div>
          ) : (
            <ul className="max-h-80 overflow-y-auto divide-y divide-[#F1ECFE] dark:divide-[#C4B5FD]/8">
              {results.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <li
                    key={item.id}
                    id={`${listboxId}-option-${idx}`}
                    role="option"
                    aria-selected={isActive}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelect(item)}
                      className={`w-full text-left px-4 py-3 flex items-start justify-between gap-3 transition-colors ${
                        isActive
                          ? 'bg-[#F3EEFF] dark:bg-[#231B45]'
                          : 'hover:bg-[#FAF8FF] dark:hover:bg-[#1A1434]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs text-[#6D28D9] dark:text-[#C4B5FD] mb-0.5">
                          <span className="font-medium">{TYPE_LABELS[item.type]}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#6B628D] dark:text-[#9D93BF] truncate">
                            {item.subtitle}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-[#130F26] dark:text-[#F4F2FF] truncate">
                          {item.title}
                        </p>
                        {item.snippet && (
                          <p className="text-xs text-[#59507A] dark:text-[#A89EC9] line-clamp-1 mt-0.5">
                            {item.snippet}
                          </p>
                        )}
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 shrink-0 mt-1 text-[#8B5CF6]"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
