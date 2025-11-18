"use client"

import { useState } from "react"
import { X, Sparkles } from "lucide-react"

export function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-2 px-4 text-center text-sm relative">
      <div className="flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4" />
        <span className="font-medium">Limited Availability:</span>
        <span>Accepting 3 new projects for Q4 2025</span>
        <a href="/contact" className="underline hover:no-underline ml-2">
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
  )
}
