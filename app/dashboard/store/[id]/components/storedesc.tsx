
"use client";

import React, { useState } from "react";
import { Store, FileText, Sparkles, ChevronDown, ChevronUp } from "lucide-react";

interface StoreDescriptionProps {
  description?: string;
}

const WORD_LIMIT = 50;

const StoreDescription = ({ description }: StoreDescriptionProps) => {
  const [expanded, setExpanded] = useState(false);

  if (!description?.trim()) return null;

  const words = description.trim().split(/\s+/);
  const isLong = words.length > WORD_LIMIT;

  const shortDescription = words.slice(0, WORD_LIMIT).join(" ");

  return (
    <section className="overflow-hidden rounded-2xl border border-gray-200/70 bg-white dark:border-white/[0.08] dark:bg-[#111116]">

      {/* Header */}
      <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-5 sm:px-7 dark:border-white/[0.07]">

        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-400/10 dark:text-violet-300">
          <Store size={21} strokeWidth={1.8} />
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold tracking-tight text-gray-950 dark:text-white">
            About this space
          </h2>

          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
            Get to know the space before you book.
          </p>
        </div>

       
      </div>

      {/* Description */}
      <div className="px-5 py-6 sm:px-7 sm:py-7">

        <div className="mb-4 flex items-center gap-2">
          <FileText
            size={16}
            className="text-violet-600 dark:text-violet-400"
          />

          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-400 dark:text-gray-500">
            Space overview
          </span>
        </div>

        <p className="whitespace-pre-line break-words text-[15px] leading-7 text-gray-600 dark:text-gray-300 sm:text-base sm:leading-8">
          {expanded || !isLong
            ? description
            : `${shortDescription}...`}
        </p>

        {/* Read More / Show Less */}
        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            className="mt-5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-gray-900 underline underline-offset-4 transition-colors hover:text-violet-600 dark:text-white dark:hover:text-violet-400"
          >
            {expanded ? (
              <>
                Show less
                <ChevronUp size={16} />
              </>
            ) : (
              <>
                Read more
                <ChevronDown size={16} />
              </>
            )}
          </button>
        )}

      </div>
    </section>
  );
};

export default StoreDescription;
