"use client";

import { useState } from "react";
import { X, Sparkles } from "lucide-react";

export function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2 px-4 text-center text-xs sm:text-sm relative">
      <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 pr-8">
        <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
        <span className="font-medium">Limited Availability:</span>
        <span className="hidden sm:inline">
          Accepting 3 new projects for Q1 2026
        </span>
        <span className="sm:hidden">3 slots for Q1 2026</span>
        <a
          href="/contact"
          className="underline hover:no-underline ml-1 sm:ml-2 whitespace-nowrap"
        >
          Apply now →
        </a>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 hover:bg-white/20 rounded p-1 transition-colors"
        aria-label="Close announcement"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
