"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Phone, X } from "lucide-react";

export function StickyCallButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling 100px
      setIsVisible(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 md:hidden">
      {isMinimized ? (
        <Button
          size="sm"
          onClick={() => setIsMinimized(false)}
          className="rounded-full w-12 h-12 shadow-lg bg-blue-600 hover:bg-blue-700"
        >
          <Phone className="w-5 h-5" />
        </Button>
      ) : (
        <div className="bg-white rounded-2xl shadow-lg border p-3 sm:p-4 max-w-xs">
          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <h4 className="font-semibold text-slate-900 text-xs sm:text-sm">
              Ready to start?
            </h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMinimized(true)}
              className="h-6 w-6 p-0 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-xs text-slate-600 mb-2 sm:mb-3">
            Get your custom AI solution proposal in 24 hours.
          </p>
          <Button size="sm" className="w-full text-xs sm:text-sm" asChild>
            <a href="/contact">Book Discovery Call</a>
          </Button>
        </div>
      )}
    </div>
  );
}
