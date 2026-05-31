"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

export const AnnouncementBar: React.FC = () => {
  const { openDemoModal, setDemoSource } = useAppContext();
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 12, seconds: 45 });

  // Countdown timer simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset to mock another countdown loop
          return { hours: 4, minutes: 12, seconds: 45 };
        }
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (t: typeof timeLeft) => {
    const pad = (num: number) => String(num).padStart(2, "0");
    return `${pad(t.hours)}h : ${pad(t.minutes)}m : ${pad(t.seconds)}s`;
  };

  const handleCTA = () => {
    setDemoSource("Announcement Bar CTA");
    openDemoModal();
  };

  return (
    <div className="w-full bg-primary text-slate-100 py-2.5 px-4 text-xs font-semibold select-none flex flex-col md:flex-row justify-between items-center gap-2 border-b border-slate-800 z-50 relative">
      <div className="flex items-center gap-2 text-center md:text-left">
        <span className="flex items-center gap-1.5 bg-accent/20 border border-accent/35 text-accent px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider animate-pulse">
          <Sparkles className="w-3 h-3" /> Live
        </span>
        <span className="text-slate-200">
          Admissions Open for 2026 Academic Session. <span className="text-white font-bold">1:1 Premium Batches.</span>
        </span>
      </div>

      <div className="flex items-center gap-3">
        {/* Scarcity Countdown timer */}
        <div className="hidden sm:flex items-center gap-1 text-[11px] text-slate-350 bg-slate-800 border border-slate-700 px-2 py-0.5 rounded-md font-mono">
          <span>Registration closes:</span>
          <span className="text-accent font-extrabold">{formatTime(timeLeft)}</span>
        </div>

        <button
          onClick={handleCTA}
          className="flex items-center gap-1 text-accent hover:text-amber-400 font-bold transition focus:outline-none cursor-pointer group"
        >
          Enroll Today
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};
