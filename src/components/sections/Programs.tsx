"use client";

import React, { useState } from "react";
import { Check, ArrowRight, ShieldCheck, Star } from "lucide-react";
import { Button } from "../ui/Button";
import { useAppContext } from "@/context/AppContext";

interface ProgramData {
  category: "school" | "competitive" | "foundation";
  title: string;
  grades: string;
  desc: string;
  features: string[];
  ctaText: string;
  tag?: string;
}

const PROGRAMS_DATA: ProgramData[] = [
  {
    category: "school",
    title: "Junior School Program",
    grades: "Grade 4 to 5",
    desc: "Build conceptual mathematics foundations, mental math, reading fluency, grammar and basic scientific observation skills in a supportive setting.",
    features: [
      "Activity-driven school syllabus maps",
      "Conceptual math arithmetic confidence",
      "Daily reading and vocabulary drills",
      "Interactive 1:1 focused sessions",
    ],
    ctaText: "Explore Junior Prep",
  },
  {
    category: "school",
    title: "Middle School Program",
    grades: "Grade 6 to 8",
    desc: "Bridges the gap from simple memorization to logical deductions, introducing algebra, chemistry equations, and structured essay writing.",
    features: [
      "Algebraic math & scientific methodology",
      "Structured weekly term paper mock audits",
      "Comprehensive homework worksheets",
      "Standard 1:1 interactive hours",
    ],
    ctaText: "Explore Middle Prep",
    tag: "Recommended",
  },
  {
    category: "school",
    title: "Secondary Board Program",
    grades: "Grade 9 to 10",
    desc: "Intensive board exam preparation paths designed to systematically lock in 95%+ marks in CBSE, ICSE & State Boards.",
    features: [
      "Full board syllabus aligned coverage",
      "Past 10 years board paper solutions",
      "Bi-weekly mock board audits with analysis",
      "Subject-matter specialized board experts",
    ],
    ctaText: "Secure Board Seat",
  },
  {
    category: "school",
    title: "Senior Secondary Program",
    grades: "Grade 11 to 12",
    desc: "PCM/B Stream specialized support or Commerce/Accountancy tracking to maximize scores in final high-stakes school boards.",
    features: [
      "Board examiners and verified experts",
      "Detailed numeric and derivation practice",
      "Formula cheat sheet blueprints",
      "Syllabus matching school timelines",
    ],
    ctaText: "Secure High School Seat",
  },
  {
    category: "competitive",
    title: "Class 10 & 12 Boards Specialist",
    grades: "Grade 10 & 12 Boards",
    desc: "Rigorous examiners guidelines, custom blueprints, paper scoring hacks, and board exam simulation drills to score perfect percentages.",
    features: [
      "Examiner evaluated mock papers",
      "High-weightage chapter focus sheets",
      "Common error elimination audits",
      "Strict answer writing formats",
    ],
    ctaText: "Book Examiner Session",
    tag: "Board Examiners",
  },
  {
    category: "foundation",
    title: "Junior Olympiad & NTSE",
    grades: "Grade 6 to 10",
    desc: "Strategic syllabus exposure to prepare young minds for logical reasoning, mental ability, SOF Math/Science Olympiads and scholarships.",
    features: [
      "Olympiad / NTSE mock test papers",
      "Logical reasoning logic matrices",
      "Mental ability aptitude worksheets",
      "Sunday Olympiad mock competitions",
    ],
    ctaText: "Claim Free Olympiad Class",
  },
];

export const Programs: React.FC = () => {
  const { openDemoModal, setDemoSource } = useAppContext();
  const [activeTab, setActiveTab] = useState<"all" | "school" | "competitive" | "foundation">("all");

  const handleCTA = (programTitle: string) => {
    setDemoSource(`Programs Selection: ${programTitle}`);
    openDemoModal();
  };

  const filteredPrograms = activeTab === "all"
    ? PROGRAMS_DATA
    : PROGRAMS_DATA.filter((p) => p.category === activeTab);

  return (
    <section id="programs" className="py-16 md:py-24 bg-brand-surface border-y border-slate-100 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h2 className="text-xs font-bold text-secondary uppercase tracking-widest">
            Structured Programs
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
            Find the Perfect Learning Program for Your Child
          </h3>
          <p className="text-base text-slate-500 font-normal leading-relaxed">
            From basic elementary foundations to high-stakes board excellence and ultra-competitive entrances, we have specialized expert divisions.
          </p>
        </div>

        {/* Tab filters */}
        <div className="flex justify-center mb-12">
          <div className="segmented-control flex flex-wrap justify-center gap-1 max-w-full">
            {[
              { id: "all", label: "All Programs" },
              { id: "school", label: "School Curriculum" },
              { id: "competitive", label: "JEE / NEET Prep" },
              { id: "foundation", label: "Early Foundations" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`segmented-control-item cursor-pointer focus:outline-none ${
                  activeTab === tab.id ? "active" : ""
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>


        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrograms.map((p, idx) => (
            <div
              key={idx}
              className={`bg-white rounded-xl border p-6 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden ${
                p.tag ? "border-secondary/60 ring-1 ring-secondary/20 shadow-md" : "border-slate-100"
              }`}
            >
              {/* Corner Tag */}
              {p.tag && (
                <div className="absolute top-0 right-0 bg-secondary text-white text-[9px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-bl-lg">
                  {p.tag}
                </div>
              )}

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  {p.grades}
                </span>
                
                <h4 className="text-xl font-extrabold text-slate-900 mt-1 leading-snug">
                  {p.title}
                </h4>

                <p className="text-sm text-slate-500 font-normal leading-relaxed mt-2.5">
                  {p.desc}
                </p>

                {/* Features Checkbox */}
                <div className="mt-5 space-y-2.5 pt-5 border-t border-slate-50">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    What's Included:
                  </span>
                  {p.features.map((f, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5">
                      <div className="h-4.5 w-4.5 rounded-full bg-blue-50 flex items-center justify-center text-secondary flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </div>
                      <span className="text-xs text-slate-650 font-normal leading-tight">
                        {f}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8 pt-4">
                <Button
                  onClick={() => handleCTA(p.title)}
                  variant={p.tag ? "secondary" : "outline"}
                  size="md"
                  className="w-full text-xs py-2.5 flex items-center justify-center gap-1 font-bold"
                >
                  {p.ctaText}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
