"use client";

import React from "react";
import { CalendarRange, ShieldAlert, Award, Sliders, LineChart, BadgeCheck } from "lucide-react";
import { Button } from "../ui/Button";
import { useAppContext } from "@/context/AppContext";

interface StepData {
  step: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
}

const STEPS_DATA: StepData[] = [
  {
    step: "Step 1",
    title: "Book Free 1-Hour Demo",
    desc: "Reserve your slot in under 60 seconds. We'll consult with you to understand your child's specific boards, grade levels, and problem subjects.",
    icon: <CalendarRange className="w-5 h-5 text-blue-600" />,
  },
  {
    step: "Step 2",
    title: "1-on-1 Baseline Diagnostic",
    desc: "Your child takes a baseline assessment during the demo session. This is not a grading test, but a way to identify concept gaps and speed strengths.",
    icon: <ShieldAlert className="w-5 h-5 text-amber-600" />,
  },
  {
    step: "Step 3",
    title: "Perfect Tutor Matching",
    desc: "Our academic counselor matches your child with a verified subject-specialist tutor whose communication style perfectly fits your child's pace.",
    icon: <Sliders className="w-5 h-5 text-purple-600" />,
  },
  {
    step: "Step 4",
    title: "Custom Curriculum Blueprint",
    desc: "We generate a customized weekly blueprint mapping your school's exact timeline, focusing heavily on bridging identified diagnostic gaps first.",
    icon: <Award className="w-5 h-5 text-red-650" />,
  },
  {
    step: "Step 5",
    title: "Sunday Quizzes & Live Logs",
    desc: "Students take weekly milestone tests. We share topic-by-topic analytics directly to parent WhatsApp alongside verified tutor qualitative feedback.",
    icon: <LineChart className="w-5 h-5 text-emerald-600" />,
  },
  {
    step: "Step 6",
    title: "Academic Excellence & Success",
    desc: "Watch your child's grades, logic, and self-confidence improve. 95% of parents report measurable improvement within the first 8 weeks.",
    icon: <BadgeCheck className="w-5 h-5 text-blue-600" />,
  },
];

export const HowItWorks: React.FC = () => {
  const { openDemoModal, setDemoSource } = useAppContext();

  const handleCTA = () => {
    setDemoSource("How It Works - Timeline CTA");
    openDemoModal();
  };

  return (
    <section className="py-16 md:py-24 bg-brand-surface border-y border-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-secondary uppercase tracking-widest">
            Our Proven Framework
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
            6 Simple Steps to Academic Mastery
          </h3>
          <p className="text-base text-slate-500 font-normal leading-relaxed">
            We've eliminated the guesswork. Our systematic baseline-to-benchmarked framework ensures predictable, structured success.
          </p>
        </div>

        {/* Timeline Grid Layout */}
        <div className="relative border-l border-slate-200 ml-4 md:ml-0 md:border-l-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-x-12 md:gap-y-16 pl-6 md:pl-0">
          
          {/* Loop Steps */}
          {STEPS_DATA.map((step, idx) => (
            <div key={idx} className="relative mb-12 md:mb-0 md:pl-0 flex flex-col justify-start">
              
              {/* Step indicator Circle */}
              <div className="absolute -left-[35px] top-0 md:relative md:left-0 md:mb-4 h-9 w-9 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center font-extrabold text-xs text-slate-800 z-10 hover:border-secondary hover:text-secondary transition-colors duration-200">
                {idx + 1}
              </div>

              {/* Step text content box */}
              <div className="bg-white border border-slate-100/80 rounded-xl p-5 md:hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center gap-2.5">
                  <div className="h-8 w-8 rounded bg-slate-50 border border-slate-100 flex items-center justify-center">
                    {step.icon}
                  </div>
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">
                    {step.step}
                  </span>
                </div>

                <h4 className="text-base font-extrabold text-slate-900 mt-3.5 leading-tight">
                  {step.title}
                </h4>
                
                <p className="text-xs text-slate-500 font-normal leading-relaxed mt-2">
                  {step.desc}
                </p>
              </div>

            </div>
          ))}

        </div>

        {/* Action Call to action */}
        <div className="mt-12 text-center">
          <Button
            onClick={handleCTA}
            variant="secondary"
            size="lg"
            className="shadow-md shadow-blue-500/10 font-bold uppercase tracking-wider"
          >
            Claim Your Free Assessment Session Now
          </Button>
        </div>

      </div>
    </section>
  );
};
