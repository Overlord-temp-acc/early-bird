"use client";

import React from "react";
import { Sparkles, Calendar, MessageSquare, PhoneCall } from "lucide-react";
import { Button } from "../ui/Button";
import { useAppContext } from "@/context/AppContext";

export const Conversion: React.FC = () => {
  const { openDemoModal, setDemoSource, slotsRemaining } = useAppContext();

  const handleDemoClick = () => {
    setDemoSource("Final Conversion Section - Free Demo");
    openDemoModal();
  };

  return (
    <section className="py-16 md:py-24 bg-slate-950 text-white relative overflow-hidden border-t border-slate-900">
      {/* Visual background accents */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,#2563eb10,transparent_50%)]" />
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center space-y-8">
        
        {/* Urgent Scarcity Badge */}
        <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-800 px-3.5 py-1.5 rounded-full select-none">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">
            Urgent: Only <span className="text-accent font-extrabold">{slotsRemaining} Demo Slots Left</span> for Next Week's Batch
          </span>
        </div>

        {/* Copy */}
        <div className="space-y-4 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight">
            Give Your Child the Academic <br />
            <span className="text-blue-400">Advantage They Deserve</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 font-normal leading-relaxed max-w-xl mx-auto">
            Book a free 1-hour live diagnostic demo class today. Rebuild concept foundations, eliminate stress, and experience the Early Bird difference.
          </p>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center pt-4">
          <Button
            variant="accent"
            size="xl"
            onClick={handleDemoClick}
            className="w-full sm:w-auto shadow-lg shadow-amber-500/10 font-bold uppercase tracking-wider"
            icon={<Calendar className="w-5 h-5 text-primary" />}
            iconPosition="left"
          >
            Book Free Demo Class
          </Button>
          
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-slate-800 bg-slate-900 hover:bg-slate-850 focus:outline-none transition py-3.5 px-8 rounded-xl font-bold text-xs uppercase tracking-wider cursor-pointer"
          >
            <MessageSquare className="w-5 h-5 text-emerald-500" />
            Talk to an Advisor
          </a>
        </div>

        {/* Sub text list */}
        <div className="flex justify-center space-x-6 pt-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest flex-wrap gap-y-2">
          <span>✓ 100% Free 1-Hour Session</span>
          <span>✓ baseline Diagnostic report</span>
          <span>✓ school Board mapped Tutors</span>
        </div>

      </div>
    </section>
  );
};
