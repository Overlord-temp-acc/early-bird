"use client";

import React from "react";
import { Compass, Users, UserCheck, BarChart3, HelpCircle, FileSpreadsheet, Check } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

interface CardData {
  icon: React.ReactNode;
  title: string;
  desc: string;
  points: string[];
}

const CARDS_DATA: CardData[] = [
  {
    icon: <Compass className="w-6 h-6 text-secondary" />,
    title: "Personalized Learning Plans",
    desc: "Every student has an individualized curriculum based on their baseline assessment, speed, and learning style.",
    points: ["School Board syllabus mapping", "Flexible study schedules", "Targeted reinforcement modules"],
  },
  {
    icon: <UserCheck className="w-6 h-6 text-secondary" />,
    title: "Expert Subject Teachers",
    desc: "Classes led exclusively by the top 2% of educators. Tutors carry credentials from IITs, BITS, and premier universities.",
    points: ["Verified academic backgrounds", "Rigorous pedagogy coaching", "Empathetic mentoring approach"],
  },
  {
    icon: <Users className="w-6 h-6 text-secondary" />,
    title: "Small Batch Classes",
    desc: "Choose between strictly 1-on-1 private tuition or highly collaborative small groups of maximum 3 students.",
    points: ["Uninterrupted focus", "High participation engagement", "Eliminated social anxiety"],
  },
  {
    icon: <FileSpreadsheet className="w-6 h-6 text-secondary" />,
    title: "Weekly Assessments",
    desc: "Rigorous diagnostic testing every Sunday to ensure concepts are deeply locked in before moving forward.",
    points: ["Real exam simulations", "Chapter-wise mastery reports", "Remedial exercises provided"],
  },
  {
    icon: <BarChart3 className="w-6 h-6 text-secondary" />,
    title: "Progress Reports",
    desc: "Granular visual performance metrics mapped over time, delivered directly to parent WhatsApp and email.",
    points: ["Topic-wise confidence indices", "Class attendance audits", "Teacher qualitative remarks"],
  },
  {
    icon: <HelpCircle className="w-6 h-6 text-secondary" />,
    title: "Doubt-Solving Support",
    desc: "24/7 access to our dedicated instant doubt desk. Students simply upload a photo of any tough problem to get detailed steps.",
    points: ["Average response < 15 mins", "Step-by-step video solutions", "Unlimited questions allowed"],
  },
];

export const WhyEarlyBird: React.FC = () => {
  const { openDemoModal, setDemoSource } = useAppContext();

  const handleCTA = () => {
    setDemoSource("Why Early Bird - Card CTA");
    openDemoModal();
  };

  return (
    <section id="why-earlybird" className="py-16 md:py-24 bg-brand-surface scroll-mt-12 relative overflow-hidden">
      {/* Decorative back shapes */}
      <div className="absolute right-0 top-1/4 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-secondary uppercase tracking-widest">
            The Early Bird Advantage
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
            Why Parents Choose Early Bird Over Traditional Tuition
          </h3>
          <p className="text-base text-slate-500 leading-relaxed font-normal">
            We've redesigned tuition from the ground up, replacing passive lecturing with interactive, expert-guided mastery models.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CARDS_DATA.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl border border-slate-100 p-6 flex flex-col justify-between hover:shadow-xl hover:border-slate-200 transition-all duration-300 group"
            >
              <div>
                {/* Icon wrapper */}
                <div className="h-12 w-12 rounded-lg bg-slate-50 flex items-center justify-center border border-slate-100 group-hover:bg-secondary group-hover:text-white group-hover:border-secondary transition-all duration-300">
                  {card.icon}
                </div>

                <h4 className="text-lg font-bold text-slate-900 mt-4 leading-tight group-hover:text-secondary transition-colors">
                  {card.title}
                </h4>
                
                <p className="text-sm text-slate-500 font-normal leading-relaxed mt-2.5">
                  {card.desc}
                </p>

                {/* Sub features bullet checklist */}
                <ul className="mt-4 space-y-2 pt-4 border-t border-slate-50">
                  {card.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-center gap-2 text-xs text-slate-650">
                      <Check className="w-3.5 h-3.5 text-brand-success flex-shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Card CTA */}
              <div className="mt-6 pt-4">
                <button
                  onClick={handleCTA}
                  className="text-xs font-bold text-slate-800 hover:text-secondary transition cursor-pointer flex items-center gap-1.5 focus:outline-none"
                >
                  Learn how it works <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
