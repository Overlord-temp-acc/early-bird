"use client";

import React from "react";
import { Check, X, ShieldAlert, BadgeCheck } from "lucide-react";
import { Button } from "../ui/Button";
import { useAppContext } from "@/context/AppContext";

interface FeatureRow {
  name: string;
  traditional: string;
  generic: string;
  earlybird: string;
  isEbPositive: boolean;
}

const COMPARISON_ROWS: FeatureRow[] = [
  {
    name: "Tutor Quality Verification",
    traditional: "Unverified local tutors; no pedigree validation",
    generic: "Pre-recorded videos or underpaid massive lectures",
    earlybird: "Top 2% strictly verified subject experts from IIT/BITS",
    isEbPositive: true,
  },
  {
    name: "1:1 Dynamic Personalization",
    traditional: "Fixed board template; no customized gap reinforcement",
    generic: "Standard batch slides; absolutely no custom speed paths",
    earlybird: "Custom baseline diagnostic blueprint mapping school tests",
    isEbPositive: true,
  },
  {
    name: "Doubt-Solving Speed",
    traditional: "Only during next scheduled class (waits 3-5 days)",
    generic: "Delayed response forums; no real-time guidance desk",
    earlybird: "Instant 24/7 photo doubt desk with step-by-step videos",
    isEbPositive: true,
  },
  {
    name: "Milestone Assessment Rigor",
    traditional: "Rarely tested; manual paper tracking is highly messy",
    generic: "Automated standard multiple-choice templates",
    earlybird: "Rigorous weekly Sunday mock assessments mapped to boards",
    isEbPositive: true,
  },
  {
    name: "Bi-Weekly Parent Reporting",
    traditional: "Informal, subjective updates; no metric analytics",
    generic: "Monthly dashboard metrics showing basic session logins",
    earlybird: "Granular mastery data sent directly to WhatsApp & email",
    isEbPositive: true,
  },
  {
    name: "Scheduling & Tutor Matching",
    traditional: "Highly rigid; local tutors frequently cancel slots",
    generic: "Automated algorithms matching random online staff",
    earlybird: "Empathy-driven matching plus instant backup tutors",
    isEbPositive: true,
  },
  {
    name: "Parent Feedback Loop",
    traditional: "Limited to periodic short phone conversations",
    generic: "Automated monthly emails with no direct consultation",
    earlybird: "Dedicated Academic Director consultations every 2 weeks",
    isEbPositive: true,
  },
];

export const Comparison: React.FC = () => {
  const { openDemoModal, setDemoSource } = useAppContext();

  const handleCTA = () => {
    setDemoSource("Comparison Table CTA");
    openDemoModal();
  };

  return (
    <section className="py-16 md:py-24 bg-white scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-secondary uppercase tracking-widest">
            The Tuition Audit
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
            How Early Bird Redefines the Educational Standard
          </h3>
          <p className="text-base text-slate-500 font-normal leading-relaxed">
            Compare our rigorous academic structure against local home tutors and generic mass-market video apps.
          </p>
        </div>

        {/* Swipe indicator for mobile */}
        <div className="block md:hidden text-center mb-3.5 text-[9px] text-slate-400 font-black uppercase tracking-widest animate-pulse">
          ← Swipe Horizontally to Compare →
        </div>

        {/* Matrix Container */}
        <div className="overflow-x-auto rounded-2xl border border-slate-100 shadow-xl bg-white max-w-5xl mx-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider font-bold">
                <th className="py-5 px-6 font-extrabold w-1/4">Key Features</th>
                <th className="py-5 px-6 font-semibold w-1/4 text-slate-400">Traditional Tuition</th>
                <th className="py-5 px-6 font-semibold w-1/4 text-slate-400">Generic Online Apps</th>
                <th className="py-5 px-6 font-extrabold w-1/4 text-accent bg-slate-850 border-x border-slate-800">
                  ★ Early Bird Academy
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-650">
              {COMPARISON_ROWS.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition duration-150">
                  <td className="py-4.5 px-6 font-extrabold text-slate-900">{row.name}</td>
                  
                  {/* Traditional */}
                  <td className="py-4.5 px-6">
                    <div className="flex items-start gap-1.5 text-slate-500">
                      <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                      <span>{row.traditional}</span>
                    </div>
                  </td>
                  
                  {/* Generic */}
                  <td className="py-4.5 px-6">
                    <div className="flex items-start gap-1.5 text-slate-500">
                      <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                      <span>{row.generic}</span>
                    </div>
                  </td>
                  
                  {/* Early Bird */}
                  <td className="py-4.5 px-6 bg-blue-50/15 border-x border-slate-100 text-slate-850 font-bold">
                    <div className="flex items-start gap-2 text-slate-900">
                      <Check className="w-4 h-4 text-brand-success flex-shrink-0 mt-0.5 stroke-[2.5]" />
                      <span>{row.earlybird}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom CTA block */}
        <div className="mt-12 text-center space-y-4 max-w-xl mx-auto">
          <p className="text-xs text-slate-450 font-medium">
            *Audited statistics compiled from interviews with over 200 parents in 2025 who transitioned to Early Bird.
          </p>
          <Button
            onClick={handleCTA}
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto font-bold uppercase tracking-wider py-3 shadow-lg shadow-blue-500/10"
          >
            Experience the Early Bird Difference Today
          </Button>
        </div>

      </div>
    </section>
  );
};
