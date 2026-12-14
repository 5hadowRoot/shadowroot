import React from 'react';
import { Terminal } from 'lucide-react';

interface TerminalEmptyStateProps {
  command: string;
  title: string;
  description: string;
  hint?: string;
  scopeLabel?: string;
  action?: React.ReactNode;
}

export function TerminalEmptyState({
  command,
  title,
  description,
  hint,
  scopeLabel = 'ShadowRoot@archive',
  action,
}: TerminalEmptyStateProps) {
  return (
    <div className="sr-hud-frame rounded-xl overflow-hidden sr-glass">
      <div className="px-4 sm:px-5 py-2.5 bg-[#EFEAFF]/90 dark:bg-[#0D0A1D]/90 border-b border-[#DFD7FA] dark:border-[#C4B5FD]/12 flex items-center justify-between gap-3 text-xs font-mono">
        <span className="inline-flex items-center gap-2 text-[#5B21B6] dark:text-[#C4B5FD] truncate">
          <Terminal className="w-3.5 h-3.5 text-[#7C3AED] dark:text-[#8B5CF6] shrink-0" aria-hidden="true" />
          <span className="truncate">{scopeLabel}</span>
        </span>
        <span className="text-[#7A719C] dark:text-[#8E84B3] whitespace-nowrap shrink-0">
          0 entries
        </span>
      </div>

      <div className="p-6 sm:p-8 space-y-4">
        <div className="rounded-lg px-4 py-2.5 bg-[#090814] border border-[#8B5CF6]/25 font-mono text-xs sm:text-[13px] text-[#4ADE80] overflow-x-auto">
          <span className="text-[#A78BFA] select-none">$ </span>
          <span>{command}</span>
        </div>

        <div className="space-y-1.5">
          <h3 className="font-display text-lg sm:text-xl font-semibold text-[#130F26] dark:text-[#F4F2FF]">
            {title}
          </h3>
          <p className="text-sm text-[#524B73] dark:text-[#B9B0DC] leading-relaxed max-w-2xl">
            {description}
          </p>
          {hint && (
            <p className="text-xs font-mono text-[#6D28D9] dark:text-[#C4B5FD] pt-1 break-words">
              {hint}
            </p>
          )}
        </div>

        {action && <div className="pt-1">{action}</div>}
      </div>
    </div>
  );
}
