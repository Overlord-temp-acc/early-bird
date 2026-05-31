"use client";

import React, { useState } from "react";
import { Search, HelpCircle, MessageSquare } from "lucide-react";
import { AccordionItem } from "../ui/Accordion";

interface FAQItem {
  q: string;
  a: string;
}

const FAQS_DATA: FAQItem[] = [
  {
    q: "What makes Early Bird different from other online tuition platforms?",
    a: "Unlike mass-market apps that rely on pre-recorded video packages or massive lectures of 50+ students, Early Bird is strictly interactive, offering live 1:1 or micro-group sessions (max 3 students) guided by verified top-tier subject experts. Every child receives a custom-mapped curriculum based on their baseline diagnostic performance, matching their school syllabus timeline.",
  },
  {
    q: "Are teachers verified, and what are their qualifications?",
    a: "Absolutely. We select exclusively the top 2% of academic educators. Tutors must clear an exhaustive multi-stage screening containing background checks, credentials verification, subject-matter tests, and pedagogy evaluations. Tutors carry credentials from premier institutes like IITs, BITS, and central universities, averaging 8+ years of teaching experience.",
  },
  {
    q: "How does the 1:1 baseline diagnostic demo trial class work?",
    a: "The free trial session is a comprehensive 60-minute interactive live class. The tutor introduces core topics matching your child's active school chapter. During this, we run a non-judgmental baseline diagnostic assessment to mapping their specific concept gaps, speed, and logical strengths, generating a free Study Blueprint.",
  },
  {
    q: "Can we request a specific tutor or choose our class timings?",
    a: "Yes. Our academic counselor works directly with you during onboarding to align schedules. We match tutors based on academic need, communication style, and scheduling preferences. If at any point you feel the tutor compatibility isn't perfect, you can request an immediate counselor match change.",
  },
  {
    q: "Which school boards do you support (CBSE, ICSE, State Boards)?",
    a: "We support all major national, international, and regional educational boards in India, including CBSE, ICSE/ISC, International Baccalaureate (IB), Cambridge Assessment (IGCSE/A-Levels), and major State Boards (Maharashtra, Karnataka, Delhi, and others). All curriculum tracks are board-specific.",
  },
  {
    q: "How do weekly assessments and Sunday mock examinations work?",
    a: "Every Sunday, students take structured milestone assessments on our secure canvas. These are designed to mimic exact board-exam templates. Once completed, tutors perform deep paper evaluations. We map error patterns to target immediate reinforcement drills during the coming week's classes.",
  },
  {
    q: "What are the batch sizes? Are they strictly 1:1 or small groups?",
    a: "Parents can choose between: 1) Strict 1-on-1 private tuition, providing total undivided teacher attention, or 2) Premium small batches capped strictly at a maximum of 3 students, which supports healthy peer-group dialogues and collaborative algebraic worksheets.",
  },
  {
    q: "What happens if my child misses a scheduled session? Can we reschedule?",
    a: "Yes. We require a simple 4-hour advance notice to reschedule any session. Missed classes can be rescheduled within the same billing cycle at no extra cost, ensuring your child never falls behind on their curriculum blueprint.",
  },
  {
    q: "How are progress reports sent, and what details do they contain?",
    a: "We send detailed bi-weekly graphical performance analytics directly to parent WhatsApp and email. Reports map topic-wise confidence indices, Sunday exam scores over time, syllabus coverage stats, homework checklist completion rates, and comprehensive qualitative remarks from the tutor.",
  },
  {
    q: "Is there continuous parent consultation or feedback support?",
    a: "Yes. In addition to bi-weekly reports, we assign a dedicated Academic Director to every student. The director hosts a 15-minute alignment call with the parents every two weeks to address concerns, evaluate pacing, and adjust the learning plan target goals.",
  },
  {
    q: "How does the 24/7 instant homework doubt desk function?",
    a: "Students have priority access to our instant doubt dashboard. When stuck on a textbook problem or school worksheet, they simply take a photo of the query and upload it. A verified subject expert responds within an average of 15 minutes, sending a detailed, step-by-step video explanation.",
  },
  {
    q: "Can we cancel our subscription or request a refund if not satisfied?",
    a: "Yes. We operate on a fully transparent, monthly subscription model with no locked-in long-term contracts. Parents can pause or cancel at any time. We also offer a 100% Satisfaction Guarantee: if you wish to cancel within the first 14 days, we refund all unused class credits instantly.",
  },
];

export const FAQ: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = FAQS_DATA.filter(
    (faq) =>
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="faq" className="py-16 md:py-24 bg-white scroll-mt-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <h2 className="text-xs font-bold text-secondary uppercase tracking-widest">
            Parent Support Desk
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
            Frequently Asked Questions
          </h3>
          <p className="text-base text-slate-500 font-normal leading-relaxed">
            Have questions about tutor credentials, board alignments, or scheduling? Browse our comprehensive parent knowledgebase.
          </p>
        </div>

        {/* Dynamic Search Bar */}
        <div className="relative mb-8 max-w-xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search questions (e.g. CBSE boards, tutor qualifications, doubts)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full py-3.5 pl-12 pr-4 rounded-full bg-slate-50 border-0 text-xs font-medium text-slate-800 transition-all duration-200 placeholder-slate-400 focus:bg-white focus:shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
          />

        </div>

        {/* FAQ Accordion container */}
        <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 md:p-8 shadow-xs">
          {filteredFaqs.length > 0 ? (
            <div className="divide-y divide-slate-205">
              {filteredFaqs.map((faq, idx) => (
                <AccordionItem key={idx} title={faq.q}>
                  {faq.a}
                </AccordionItem>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 space-y-2">
              <HelpCircle className="w-8 h-8 text-slate-300 mx-auto" />
              <h5 className="text-sm font-bold text-slate-800">No matching questions found</h5>
              <p className="text-xs text-slate-450">
                Try searching for simple keywords like "board", "tutor", "reschedule", or "diagnostic".
              </p>
            </div>
          )}
        </div>

        {/* Bottom support links */}
        <div className="mt-8 text-center bg-slate-900 text-white rounded-xl p-5 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="h-8 w-8 bg-blue-500/10 text-blue-400 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div>
              <h5 className="text-xs font-bold text-slate-200 leading-snug">Still have unanswered questions?</h5>
              <p className="text-[10px] text-slate-450 leading-snug">Consult with a dedicated Early Bird counselor now.</p>
            </div>
          </div>
          <a
            href="https://wa.me/919876543210"
            target="_blank"
            className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2 px-4 rounded-lg flex items-center gap-1 cursor-pointer transition focus:outline-none"
          >
            Chat on WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
};
