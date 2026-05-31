"use client";

import React from "react";
import { Star, ShieldCheck, Quote, TrendingUp } from "lucide-react";
import { Carousel } from "../ui/Carousel";

interface ReviewSlideData {
  parent: string;
  role: string;
  student: string;
  board: string;
  beforeScore: string;
  afterScore: string;
  text: string;
  subject: string;
}

const REVIEWS: ReviewSlideData[] = [
  {
    parent: "Dr. Vikram Joshi",
    role: "Senior Consultant Cardiologist",
    student: "Kabir Joshi (Grade 10)",
    board: "CBSE Boards",
    beforeScore: "54%",
    afterScore: "92%",
    text: "Kabir was severely struggling with quadratic proofs and trigonometry, completely losing interest in math. Early Bird matched him with an M.Tech expert who rebuilt his algebra foundations step-by-step. His Sunday mock tests consistently tracked his growth, and his final board results were beyond our expectations.",
    subject: "Mathematics Mastery",
  },
  {
    parent: "Mrs. Preeti Nair",
    role: "Associate Director at Tech Firm",
    student: "Ananya Nair (Grade 12)",
    board: "ISC Board Physics",
    beforeScore: "68%",
    afterScore: "96%",
    text: "Ananya found high-school numeric optics derivations incredibly confusing. The 1:1 dedicated focus on Early Bird was the perfect solution. Her tutor cleared every single homework query within 10 minutes on the doubt desk, letting her master board-level numerical derivations with absolute clarity.",
    subject: "Physics Board Prep",
  },
  {
    parent: "Prof. Rajesh Sen",
    role: "Department of Physics, JU",
    student: "Rohan Sen (Grade 9)",
    board: "ICSE Foundations",
    beforeScore: "60%",
    afterScore: "94%",
    text: "As an educator myself, I was highly critical of typical learning apps that offer passive pre-recorded videos. Early Bird is entirely different. The sessions are fully live, dialog-driven, and run on a personalized curriculum aligned with my son's school syllabus. I highly recommend it to any busy parent.",
    subject: "Chemistry & Sciences",
  },
];

export const Testimonials: React.FC = () => {
  const slides = REVIEWS.map((rev, idx) => (
    <div
      key={idx}
      className="max-w-4xl w-full bg-white rounded-2xl border border-slate-100 p-6 md:p-10 shadow-lg flex flex-col md:flex-row gap-8 items-center"
    >
      
      {/* Left panel: Score Progress Visual */}
      <div className="w-full md:w-1/3 bg-slate-50 border border-slate-100 rounded-xl p-5 flex flex-col justify-between self-stretch text-center md:text-left">
        <div>
          <span className="text-[9px] font-bold text-secondary uppercase tracking-widest bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full inline-block">
            {rev.subject}
          </span>
          <h5 className="text-sm font-bold text-slate-800 mt-3 leading-snug">
            {rev.student}
          </h5>
          <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5">
            {rev.board}
          </p>
        </div>

        {/* Before/After Progress stats */}
        <div className="my-6 flex items-center justify-around md:justify-start md:gap-6">
          <div>
            <div className="text-[10px] font-bold text-slate-400">Before</div>
            <div className="text-2xl font-black text-slate-450 mt-1 line-through">{rev.beforeScore}</div>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[9px] font-extrabold text-emerald-600 bg-emerald-100 border border-emerald-250 px-1.5 py-0.2 rounded-full animate-pulse">
              Grade Up
            </span>
            <TrendingUp className="w-3.5 h-3.5 text-slate-400 mt-1" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-secondary">Early Bird</div>
            <div className="text-3xl font-black text-secondary mt-1">{rev.afterScore}</div>
          </div>
        </div>

        <div className="text-[10px] text-slate-450 leading-tight">
          *Scores verified against certified school mark sheets.
        </div>
      </div>

      {/* Right panel: Parent Review Text */}
      <div className="w-full md:w-2/3 flex flex-col justify-between self-stretch">
        <div className="space-y-4">
          {/* Rating */}
          <div className="flex justify-between items-center">
            <div className="flex gap-0.5 text-accent">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <Quote className="w-8 h-8 text-slate-100 fill-current flex-shrink-0" />
          </div>
          
          <p className="text-xs sm:text-sm text-slate-650 font-normal leading-relaxed">
            "{rev.text}"
          </p>
        </div>

        {/* Parent info */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <h5 className="text-xs font-bold text-slate-850">{rev.parent}</h5>
            <p className="text-[10px] text-slate-400 font-medium">{rev.role}</p>
          </div>
          <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full flex items-center gap-0.5 select-none">
            <ShieldCheck className="w-3.5 h-3.5" /> Parent Verified
          </span>
        </div>
      </div>

    </div>
  ));

  return (
    <section id="results-stories" className="py-16 md:py-24 bg-brand-surface border-y border-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h2 className="text-xs font-bold text-secondary uppercase tracking-widest">
            Parent Success Stories
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
            Real Improvements from Real Parents
          </h3>
          <p className="text-base text-slate-500 font-normal leading-relaxed">
            Read comprehensive logs and feedback from parents whose children achieved massive conceptual breakthroughs.
          </p>
        </div>

        {/* Carousel Slider */}
        <div className="w-full">
          <Carousel slides={slides} />
        </div>

      </div>
    </section>
  );
};
