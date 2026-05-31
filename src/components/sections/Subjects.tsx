"use client";

import React, { useState } from "react";
import { 
  Binary, School, Flame, FlaskConical, Dna, BookOpen, Globe, Terminal, 
  Briefcase, Landmark, PieChart, Lightbulb, ChevronRight, X, Calendar 
} from "lucide-react";
import { Button } from "../ui/Button";
import { useAppContext } from "@/context/AppContext";

interface SubjectData {
  name: string;
  icon: React.ReactNode;
  desc: string;
  syllabus: string[];
}

const SUBJECTS_DATA: SubjectData[] = [
  {
    name: "Mathematics",
    icon: <Binary className="w-6 h-6 text-blue-600" />,
    desc: "From basic mental arithmetic to high school calculus & coordinate geometry.",
    syllabus: ["Quadratic Equations", "Trigonometric Identities", "Calculus & Limits", "Probability & Stats"],
  },
  {
    name: "Science",
    icon: <School className="w-6 h-6 text-amber-600" />,
    desc: "Integrated scientific principles for lower grades covering physics, chemistry & biology.",
    syllabus: ["Light Reflection", "Chemical Reactions", "Cell Structure & Organism", "Eco-system Cycles"],
  },
  {
    name: "Physics",
    icon: <Flame className="w-6 h-6 text-red-650" />,
    desc: "Rigorous high-school conceptual mechanics, ray optics, thermodynamics & electromagnetism.",
    syllabus: ["Newtonian Mechanics", "Electrostatic Potential", "Wave Optics & Interference", "Modern Nuclear Physics"],
  },
  {
    name: "Chemistry",
    icon: <FlaskConical className="w-6 h-6 text-emerald-600" />,
    desc: "In-depth study of physical structures, organic carbon chains, and periodic tables.",
    syllabus: ["Organic Carbon compounds", "Chemical Kinetics", "Coordination Compounds", "Electrochemistry theory"],
  },
  {
    name: "Biology",
    icon: <Dna className="w-6 h-6 text-teal-650" />,
    desc: "Exploration of human anatomy, cell structures, genetics, and botanical systems.",
    syllabus: ["Molecular Inheritance", "Human Physiology systems", "Plant Photosynthesis", "Biotechnology application"],
  },
  {
    name: "English",
    icon: <BookOpen className="w-6 h-6 text-indigo-650" />,
    desc: "Grammar refinement, analytical essays, critical reading, and literature analysis.",
    syllabus: ["Syntax & Clause analysis", "Analytical essay structure", "Shakespearean literature", "Persuasive writing"],
  },
  {
    name: "Social Science",
    icon: <Globe className="w-6 h-6 text-cyan-650" />,
    desc: "History, civics, geography, and political structures made engaging and structured.",
    syllabus: ["World War Chronicles", "Constitutional framework", "Climate patterns & Soils", "Democratic Politics"],
  },
  {
    name: "Computer Science",
    icon: <Terminal className="w-6 h-6 text-purple-650" />,
    desc: "Algorithm planning, data structures, and syntax logic in Python, Java & C++.",
    syllabus: ["Python data structures", "Object Oriented Java", "SQL Database queries", "Algorithm efficiency"],
  },
  {
    name: "Commerce",
    icon: <Briefcase className="w-6 h-6 text-rose-650" />,
    desc: "Introduction to business systems, trade mechanics, supply chains & market frameworks.",
    syllabus: ["Business environments", "Principles of Management", "Marketing strategies", "Corporate finance"],
  },
  {
    name: "Economics",
    icon: <PieChart className="w-6 h-6 text-yellow-600" />,
    desc: "Micro & macro economics, demand-supply graphs, and national income metrics.",
    syllabus: ["Demand & Price Elasticity", "National Income audit", "Banking & Money control", "Development economics"],
  },
  {
    name: "Accountancy",
    icon: <Landmark className="w-6 h-6 text-slate-650" />,
    desc: "Double-entry bookkeeping, balance sheet matching, partner settlements & cash audits.",
    syllabus: ["Partnership firm accounts", "Company Share capital", "Cash Flow Statements", "Ratio Analysis"],
  },
  {
    name: "Reasoning",
    icon: <Lightbulb className="w-6 h-6 text-amber-500" />,
    desc: "Logical deductions, verbal reasoning, pattern codes & aptitude for competitive milestones.",
    syllabus: ["Syllogisms & Logic paths", "Blood relationship matrices", "Direction sense checks", "Coding & Decoding puzzles"],
  },
];

export const Subjects: React.FC = () => {
  const { openDemoModal, setDemoSource } = useAppContext();
  const [selectedSub, setSelectedSub] = useState<SubjectData | null>(null);

  const handleDemoClick = (subName: string) => {
    setDemoSource(`Subjects Grid CTA: ${subName}`);
    setSelectedSub(null);
    openDemoModal();
  };

  return (
    <section id="subjects" className="py-16 md:py-24 bg-white scroll-mt-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-secondary uppercase tracking-widest">
            Expertise Across Disciplines
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
            12 Specialized Subjects Taught by Verified Experts
          </h3>
          <p className="text-base text-slate-500 font-normal leading-relaxed">
            Our subject divisions are led by experienced subject-matter experts, equipped with custom study blueprints and mock banks.
          </p>
        </div>

        {/* 12 Grid Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {SUBJECTS_DATA.map((sub, idx) => (
            <div
              key={idx}
              className="bg-slate-50 rounded-2xl p-5 hover:bg-slate-100/70 hover:shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:-translate-y-1 transition-all duration-250 flex flex-col justify-between group cursor-pointer select-none"
              onClick={() => setSelectedSub(sub)}
            >
              <div>
                {/* Header Row */}
                <div className="flex justify-between items-start">
                  <div className="h-10 w-10 bg-white rounded-lg flex items-center justify-center shadow-sm group-hover:bg-blue-50 transition-colors">
                    {sub.icon}
                  </div>
                  <span className="text-[10px] text-slate-400 group-hover:text-secondary font-bold uppercase transition-colors">
                    Syllabus Preview
                  </span>
                </div>

                <h4 className="text-base font-extrabold text-slate-900 mt-4 leading-tight">
                  {sub.name}
                </h4>
                
                <p className="text-xs text-slate-500 font-normal leading-relaxed mt-2 line-clamp-2">
                  {sub.desc}
                </p>
              </div>

              {/* Bottom Row */}
              <div className="mt-4 pt-3 border-t border-slate-50 flex justify-between items-center text-[10px] font-bold text-slate-450 group-hover:text-secondary transition-colors">
                <span>View Core Topics</span>
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Dynamic Syllabus Popover Modal */}
      {selectedSub && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            onClick={() => setSelectedSub(null)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
          />

          {/* Container */}
          <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl bg-white p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            {/* Close */}
            <button
              onClick={() => setSelectedSub(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-650 transition cursor-pointer p-0.5 rounded-full hover:bg-slate-50"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="h-10 w-10 bg-slate-50 rounded-lg flex items-center justify-center">
                {selectedSub.icon}
              </div>
              <div>
                <h4 className="text-lg font-extrabold text-slate-900 leading-none">
                  {selectedSub.name} Syllabus
                </h4>
                <p className="text-xs text-slate-450 mt-1 font-normal">
                  Custom curriculum mapping 2026 guidelines
                </p>
              </div>
            </div>

            {/* Syllabus list */}
            <div className="py-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2.5">
                Core High-Weightage Chapters Taught:
              </span>
              <ul className="space-y-2">
                {selectedSub.syllabus.map((topic, tIdx) => (
                  <li key={tIdx} className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-secondary flex-shrink-0"></span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-100 flex items-center justify-between text-[10px]">
                <span className="text-slate-550 font-normal">Includes weekly mock paper reviews.</span>
                <span className="text-emerald-600 font-extrabold flex items-center gap-0.5">
                  <Calendar className="w-3.5 h-3.5" /> Classes Available
                </span>
              </div>
            </div>

            {/* Modal CTAs */}
            <div className="grid grid-cols-2 gap-2 mt-2">
              <button
                onClick={() => setSelectedSub(null)}
                className="border border-slate-200 rounded-lg text-xs font-semibold py-2.5 text-slate-600 hover:bg-slate-50 cursor-pointer text-center"
              >
                Go Back
              </button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => handleDemoClick(selectedSub.name)}
                className="w-full text-xs font-bold text-center py-2.5"
              >
                Book Free Demo Class
              </Button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
