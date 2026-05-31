"use client";

import React from "react";
import { Award, Users, Star, BookOpen, TrendingUp, ShieldCheck } from "lucide-react";
import { Calculator } from "../ui/Calculator";

export const Results: React.FC = () => {
  const METRICS = [
    {
      value: "95%+",
      label: "Average Grade Improvement",
      desc: "Measured over a 3-month cycle of structured 1:1 sessions.",
      icon: <TrendingUp className="w-5 h-5 text-emerald-500" />,
    },
    {
      value: "10,000+",
      label: "Live Classes Conducted",
      desc: "Individual specialized sessions delivered across India since inception.",
      icon: <BookOpen className="w-5 h-5 text-blue-500" />,
    },
    {
      value: "500+",
      label: "95%+ Board Scores",
      desc: "Students trained systematically who went on to score perfect 95%+ marks in final school board exams.",
      icon: <Users className="w-5 h-5 text-purple-500" />,
    },
    {
      value: "4.9/5",
      label: "Parent Satisfaction Rating",
      desc: "Audited rating across independent surveys and third-party portals.",
      icon: <Star className="w-5 h-5 text-amber-500" />,
    },
  ];

  return (
    <section id="results" className="py-16 md:py-24 bg-white scroll-mt-12 relative overflow-hidden">
      {/* Background Soft circles */}
      <div className="absolute -top-10 -right-10 w-96 h-96 bg-blue-50/20 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Metrics list */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1 bg-blue-50 border border-blue-100 text-secondary font-bold px-3 py-1 rounded-full text-xs uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" /> Academic Audited Data
              </span>
              
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                Results That Speak for Themselves. Proven & Verified.
              </h2>
              
              <p className="text-base text-slate-500 font-normal leading-relaxed">
                We believe in metrics, not promises. Our structured diagnostic-to-mastery pedagogy ensures that academic growth is measurable, predictable, and permanent.
              </p>
            </div>

            {/* Metrics cards grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {METRICS.map((m, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 rounded-xl border border-slate-100 p-5 hover:border-slate-200 transition duration-200"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-black text-slate-900 leading-none">
                      {m.value}
                    </span>
                    <div className="h-8 w-8 rounded-lg bg-white shadow-sm flex items-center justify-center border border-slate-100">
                      {m.icon}
                    </div>
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 mt-3.5 leading-snug">
                    {m.label}
                  </h4>
                  <p className="text-xs text-slate-500 font-normal mt-1 leading-snug">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Parent testimonial callout */}
            <div className="bg-slate-900 text-white rounded-xl p-5 border border-slate-800 flex gap-4">
              <div className="flex-shrink-0 text-accent font-extrabold text-3xl font-serif">“</div>
              <div className="space-y-2">
                <p className="text-xs text-slate-300 font-normal leading-relaxed italic">
                  "My daughter was scoring 62% in Class 9 Math. After 2 months with Early Bird, her score jumped to 91%. The structured weekly mock papers and dedicated doubt-solving completely changed her confidence."
                </p>
                <div className="flex justify-between items-center pt-1">
                  <span className="text-[10px] font-bold text-slate-400">— Mrs. Swati Deshmukh (Parent of Aditi, Pune)</span>
                  <span className="text-[10px] text-accent font-bold">Verified Class 9 CBSE Parent</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Score Calculator Widget */}
          <div className="lg:col-span-6">
            <div className="max-w-lg mx-auto lg:max-w-none">
              <Calculator />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
