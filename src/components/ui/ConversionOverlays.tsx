"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAppContext } from "@/context/AppContext";
import { Modal } from "./Modal";
import { Button } from "./Button";
import { 
  MessageSquare, Calendar, ChevronRight, Phone, ShieldCheck, 
  BookOpen, Sparkles, X, User, BookOpenCheck, Flame 
} from "lucide-react";
import confetti from "canvas-confetti";

// Zod validation schemas
const demoBookingSchema = z.object({
  studentName: z.string().min(2, "Student name must contain at least 2 characters."),
  parentPhone: z.string().min(10, "Please enter a valid 10-digit mobile number."),
  board: z.string().min(1, "Please select an educational board."),
  grade: z.string().min(1, "Please select a school grade."),
  subject: z.string().min(1, "Please select a target subject."),
  terms: z.boolean().refine((val) => val === true, "You must accept the terms of service."),
});

type DemoBookingInputs = z.infer<typeof demoBookingSchema>;

const exitIntentSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

type ExitIntentInputs = z.infer<typeof exitIntentSchema>;

export const ConversionOverlays: React.FC = () => {
  const {
    isDemoModalOpen,
    openDemoModal,
    closeDemoModal,
    isExitIntentOpen,
    openExitIntent,
    closeExitIntent,
    demoSource,
    setDemoSource,
  } = useAppContext();



  const [isDemoSuccess, setIsDemoSuccess] = useState(false);
  const [isExitSuccess, setIsExitSuccess] = useState(false);

  // Form setups
  const {
    register: registerDemo,
    handleSubmit: handleSubmitDemo,
    reset: resetDemo,
    formState: { errors: errorsDemo, isSubmitting: isSubmittingDemo },
  } = useForm<DemoBookingInputs>({
    resolver: zodResolver(demoBookingSchema),
    defaultValues: { terms: true },
  });

  const {
    register: registerExit,
    handleSubmit: handleSubmitExit,
    reset: resetExit,
    formState: { errors: errorsExit, isSubmitting: isSubmittingExit },
  } = useForm<ExitIntentInputs>({
    resolver: zodResolver(exitIntentSchema),
  });

  // Track Exit Intent (mouse leaves top edge)
  useEffect(() => {
    // Check if user has already seen or closed exit intent in this session
    const hasSeenExit = sessionStorage.getItem("eb_exit_intent_seen");

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 20 && !hasSeenExit) {
        openExitIntent();
        sessionStorage.setItem("eb_exit_intent_seen", "true");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [openExitIntent]);

  // Demo Submission
  const onDemoSubmit = async (data: DemoBookingInputs) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Confetti celebration
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#2563EB", "#F59E0B", "#10B981"],
    });

    setIsDemoSuccess(true);
  };

  // Exit Intent Submission
  const onExitSubmit = async (data: ExitIntentInputs) => {
    await new Promise((resolve) => setTimeout(resolve, 800));

    confetti({
      particleCount: 60,
      spread: 50,
      origin: { y: 0.8 },
      colors: ["#2563EB", "#F59E0B"],
    });

    setIsExitSuccess(true);
  };

  const handleCloseDemo = () => {
    setIsDemoSuccess(false);
    resetDemo();
    closeDemoModal();
  };

  const handleCloseExit = () => {
    setIsExitSuccess(false);
    resetExit();
    closeExitIntent();
  };

  return (
    <>
      {/* 1. MAIN DEMO BOOKING MODAL */}
      <Modal
        isOpen={isDemoModalOpen}
        onClose={handleCloseDemo}
        title={!isDemoSuccess ? "Schedule 1:1 Live Diagnostic Demo" : undefined}
        description={!isDemoSuccess ? "Lock in a free 1-hour conceptual trial session + Study Blueprint for your child." : undefined}
      >
        {!isDemoSuccess ? (
          <form onSubmit={handleSubmitDemo(onDemoSubmit)} className="space-y-4 text-left">
            
            {/* Student Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Student Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="e.g. Kabir Joshi"
                  className={`w-full text-xs py-2.5 pl-10 pr-4 rounded-lg border focus:outline-none focus:ring-2 focus:ring-secondary/20 ${
                    errorsDemo.studentName ? "border-red-500" : "border-slate-205"
                  }`}
                  {...registerDemo("studentName")}
                />
              </div>
              {errorsDemo.studentName && (
                <p className="text-[10px] text-red-500 mt-1 font-semibold">
                  {errorsDemo.studentName.message}
                </p>
              )}
            </div>

            {/* Parent Phone */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Parent WhatsApp Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="tel"
                  placeholder="e.g. 9876543210"
                  className={`w-full text-xs py-2.5 pl-10 pr-4 rounded-lg border focus:outline-none focus:ring-2 focus:ring-secondary/20 ${
                    errorsDemo.parentPhone ? "border-red-500" : "border-slate-205"
                  }`}
                  {...registerDemo("parentPhone")}
                />
              </div>
              {errorsDemo.parentPhone && (
                <p className="text-[10px] text-red-500 mt-1 font-semibold">
                  {errorsDemo.parentPhone.message}
                </p>
              )}
            </div>

            {/* Dropdown selectors row */}
            <div className="grid grid-cols-2 gap-3">
              {/* Grade */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  School Grade
                </label>
                <select
                  className={`w-full text-xs py-2.5 px-3.5 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-secondary/20 ${
                    errorsDemo.grade ? "border-red-500" : "border-slate-205"
                  }`}
                  {...registerDemo("grade")}
                >
                  <option value="">Select Grade</option>
                  <option value="Grade 4-5">Grade 4 & 5 (Junior)</option>
                  <option value="Middle 6-8">Grade 6 to 8</option>
                  <option value="Secondary 9-10">Grade 9 to 10</option>
                  <option value="Senior Secondary 11-12">Grade 11 to 12</option>
                </select>
                {errorsDemo.grade && (
                  <p className="text-[10px] text-red-500 mt-1 font-semibold">
                    {errorsDemo.grade.message}
                  </p>
                )}
              </div>

              {/* Board */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Academic Board
                </label>
                <select
                  className={`w-full text-xs py-2.5 px-3.5 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-secondary/20 ${
                    errorsDemo.board ? "border-red-500" : "border-slate-205"
                  }`}
                  {...registerDemo("board")}
                >
                  <option value="">Select Board</option>
                  <option value="CBSE">CBSE India</option>
                  <option value="ICSE">ICSE / ISC</option>
                  <option value="IB">IB World</option>
                  <option value="Cambridge">Cambridge IGCSE</option>
                  <option value="State">Other State Board</option>
                </select>
                {errorsDemo.board && (
                  <p className="text-[10px] text-red-500 mt-1 font-semibold">
                    {errorsDemo.board.message}
                  </p>
                )}
              </div>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Target subject
              </label>
              <select
                className={`w-full text-xs py-2.5 px-3.5 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-secondary/20 ${
                  errorsDemo.subject ? "border-red-500" : "border-slate-205"
                }`}
                {...registerDemo("subject")}
              >
                <option value="">Select Subject</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Biology">Biology</option>
                <option value="Science">Integrated Science</option>
                <option value="English">English</option>
                <option value="Multiple">Multiple Subjects</option>
              </select>
              {errorsDemo.subject && (
                <p className="text-[10px] text-red-500 mt-1 font-semibold">
                  {errorsDemo.subject.message}
                </p>
              )}
            </div>

            {/* Terms checkbox */}
            <div className="flex items-start gap-2 pt-1.5">
              <input
                type="checkbox"
                id="terms"
                className="mt-0.5 rounded border-slate-300 text-secondary focus:ring-secondary cursor-pointer"
                {...registerDemo("terms")}
              />
              <label htmlFor="terms" className="text-[10px] text-slate-450 leading-relaxed cursor-pointer select-none">
                I agree to receive schedules updates, progress reports and details from Early Bird via WhatsApp and phone.
              </label>
            </div>
            {errorsDemo.terms && (
              <p className="text-[10px] text-red-500 font-semibold">
                {errorsDemo.terms.message}
              </p>
            )}

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-4">
              <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5 select-none">
                <ShieldCheck className="w-4 h-4 stroke-[2]" /> Certified Privacy Secured
              </span>
              <Button
                type="submit"
                variant="secondary"
                size="md"
                disabled={isSubmittingDemo}
                className="w-1/2 font-bold uppercase tracking-wider py-2.5 shadow-md shadow-blue-500/10"
              >
                {isSubmittingDemo ? "Securing Slot..." : "Secure Free Class"}
              </Button>
            </div>
          </form>
        ) : (
          <div className="text-center py-6 space-y-5">
            <div className="h-12 w-12 bg-emerald-50 text-brand-success border border-emerald-100 rounded-full flex items-center justify-center mx-auto">
              <BookOpenCheck className="w-6 h-6 stroke-[2.5]" />
            </div>

            <div>
              <h4 className="text-xl font-extrabold text-slate-900 leading-tight">
                Trial Class Secured Successfully!
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed font-normal mt-1.5">
                Congratulations! Your child's 1-on-1 baseline demo session has been scheduled.
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 text-left space-y-2 text-[11px] font-medium text-slate-650">
              <span className="text-[9px] font-bold text-secondary uppercase tracking-wider block">
                Next Steps:
              </span>
              <div className="flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary mt-1.5 flex-shrink-0"></span>
                <span>Our head academic counselor will call you within 15 minutes to confirm timings.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary mt-1.5 flex-shrink-0"></span>
                <span>We will dispatch a secure baseline class link to your WhatsApp contact.</span>
              </div>
            </div>

            <div className="pt-2">
              <Button
                onClick={handleCloseDemo}
                variant="primary"
                size="md"
                className="w-full font-bold uppercase py-2.5"
              >
                Return to Academy Homepage
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* 2. EXIT INTENT POPUP */}
      <Modal
        isOpen={isExitIntentOpen}
        onClose={handleCloseExit}
        title={!isExitSuccess ? "Wait! Don't Leave Empty-Handed" : undefined}
      >
        {!isExitSuccess ? (
          <div className="text-left space-y-4">
            <div className="flex items-center gap-2 bg-amber-50 border border-amber-100 text-amber-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider select-none w-max">
              <Flame className="w-3.5 h-3.5 fill-current" /> Exit Bonus Offer
            </div>

            <h4 className="text-lg font-extrabold text-slate-900 leading-tight">
              Get 1 Free Live Class Hour + <br />
              <span className="text-secondary font-black">Class 10-12 Revision Kit</span>
            </h4>

            <p className="text-xs text-slate-500 font-normal leading-relaxed">
              Before you go, enter your email below to instantly receive our verified Formula Cheat sheets and lock in a 100% free private lesson credit.
            </p>

            <form onSubmit={handleSubmitExit(onExitSubmit)} className="space-y-3">
              <div>
                <input
                  type="email"
                  placeholder="parent-email@gmail.com"
                  className={`w-full text-xs py-2.5 px-4 rounded-lg border focus:outline-none focus:ring-2 focus:ring-secondary/20 ${
                    errorsExit.email ? "border-red-500" : "border-slate-205"
                  }`}
                  {...registerExit("email")}
                />
                {errorsExit.email && (
                  <p className="text-[10px] text-red-500 mt-1 font-semibold">
                    {errorsExit.email.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex gap-2">
                <button
                  type="button"
                  onClick={handleCloseExit}
                  className="w-1/3 border border-slate-200 text-slate-500 rounded-lg text-xs font-semibold hover:bg-slate-50 cursor-pointer text-center"
                >
                  No, thanks
                </button>
                <Button
                  type="submit"
                  variant="secondary"
                  size="md"
                  disabled={isSubmittingExit}
                  className="w-2/3 font-bold uppercase tracking-wider py-2.5"
                >
                  {isSubmittingExit ? "Sending Blueprints..." : "Claim Free blue-print Kit"}
                </Button>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="h-12 w-12 bg-emerald-50 text-brand-success border border-emerald-100 rounded-full flex items-center justify-center mx-auto">
              <Sparkles className="w-6 h-6 stroke-[2]" />
            </div>

            <div>
              <h4 className="text-xl font-extrabold text-slate-900 leading-tight">
                Revision Kit Claimed!
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed font-normal mt-1.5">
                Excellent. We've dispatched your Free Live Class Hour voucher code and Math/Physics Revision Blueprints to your inbox.
              </p>
            </div>

            <div className="pt-2">
              <Button
                onClick={() => {
                  handleCloseExit();
                  closeDemoModal();
                  // redirect immediately to booking details
                  setTimeout(() => useAppContext().openDemoModal(), 100);
                }}
                variant="accent"
                size="md"
                className="w-full font-bold uppercase py-2.5"
              >
                Schedule Free Hour Now
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* 3. FLOATING WHATSAPP BUTTON */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        className="fixed bottom-6 right-6 z-40 h-12 w-12 rounded-full bg-emerald-500 border border-emerald-600 text-white shadow-2xl flex items-center justify-center hover:bg-emerald-600 hover:scale-105 transition-all duration-200 cursor-pointer"
        aria-label="Contact us on WhatsApp"
      >
        <MessageSquare className="w-6 h-6 fill-current text-white" />
        
        {/* Pulsing notification bubble */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-accent text-[9px] font-black text-primary items-center justify-center">
            1
          </span>
        </span>
      </a>

      {/* 4. STICKY MOBILE CTA PANEL */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-100 px-4 py-3 shadow-2xl flex items-center justify-between lg:hidden">
        <div className="text-left select-none">
          <div className="text-[10px] font-bold text-slate-400 uppercase leading-none">Special 2026 Batch</div>
          <div className="text-xs font-black text-slate-800 leading-none mt-1">1:1 Tutors Avail</div>
        </div>

        <Button
          onClick={() => {
            setDemoSource("Sticky Mobile CTA Panel");
            openDemoModal();
          }}
          variant="secondary"
          size="sm"
          className="font-bold py-2 px-5 flex items-center gap-1"
        >
          Book Demo Class <ChevronRight className="w-3.5 h-3.5" />
        </Button>
      </div>
    </>
  );
};
