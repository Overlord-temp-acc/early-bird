"use client";

import React, { useState } from "react";
import { Download, FileText, CheckCircle, Mail, Sparkles, BookOpen } from "lucide-react";
import { Button } from "../ui/Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import confetti from "canvas-confetti";
import { useAppContext } from "@/context/AppContext";

const resourceSchema = z.object({
  email: z.string().email("Please enter a valid academic or personal email address."),
  phone: z.string().min(10, "Please enter a valid 10-digit mobile number."),
});

type ResourceFormInputs = z.infer<typeof resourceSchema>;

interface ResourceData {
  title: string;
  size: string;
  downloads: string;
  desc: string;
  type: string;
}

const RESOURCES: ResourceData[] = [
  {
    title: "Class 10 CBSE Math Formulas & Cheat Sheet",
    size: "2.4 MB PDF",
    downloads: "4.5k+ Downloads",
    desc: "Every single geometry theorem, algebra formula, and board weightage breakdown structured onto 4 printable pages.",
    type: "Math Cheat Sheet",
  },
  {
    title: "Class 12 Physics derivation Blueprint",
    size: "3.1 MB PDF",
    downloads: "3.2k+ Downloads",
    desc: "Complete step-by-step optical and electrostatic derivations mapped directly to ISC and CBSE marking schemes.",
    type: "Physics Guide",
  },
  {
    title: "2026 Academic Study Planner & revision Calendar",
    size: "1.8 MB PDF",
    downloads: "5.8k+ Downloads",
    desc: "Systematic monthly scheduler template designed to balance boards prep with periodic school tests.",
    type: "Study Planner",
  },
  {
    title: "Daily practice Worksheets (Math & science)",
    size: "4.2 MB ZIP",
    downloads: "6.1k+ Downloads",
    desc: "Chapter-wise diagnostic worksheet packet containing 100+ highly repeated exam problems with full answers.",
    type: "Worksheets Packet",
  },
];

export const Resources: React.FC = () => {
  const { openDemoModal, setDemoSource } = useAppContext();
  const [selectedResource, setSelectedResource] = useState<ResourceData | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ResourceFormInputs>({
    resolver: zodResolver(resourceSchema),
  });

  const handleDownloadClick = (res: ResourceData) => {
    setSelectedResource(res);
    setIsSuccess(false);
  };

  const onSubmit = async (data: ResourceFormInputs) => {
    // Simulate API capture delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    // Celebration
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#2563EB", "#F59E0B", "#10B981"],
    });

    setIsSuccess(true);
    reset();

    // After downloading, prompt for booking demo in 2 seconds
    setTimeout(() => {
      setSelectedResource(null);
      setDemoSource(`Resource Download Success: ${selectedResource?.title}`);
      openDemoModal();
    }, 2500);
  };

  return (
    <section id="resources" className="py-16 md:py-24 bg-brand-surface border-y border-slate-100 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-secondary uppercase tracking-widest">
            Free Curated Materials
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
            Unlock High-Value Board Revision & Exam Blueprints
          </h3>
          <p className="text-base text-slate-500 font-normal leading-relaxed">
            Gain immediate access to premium planners, derivation sheets, and worksheets designed by our board examiners.
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {RESOURCES.map((res, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-100 rounded-xl p-5 hover:border-slate-350 hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="flex justify-between items-center text-[10px]">
                  <span className="bg-slate-50 border border-slate-100 text-slate-500 font-bold px-2 py-0.5 rounded-full select-none">
                    {res.type}
                  </span>
                  <span className="text-slate-400 font-mono font-medium">{res.size}</span>
                </div>

                <h4 className="text-base font-extrabold text-slate-900 mt-4 leading-tight group-hover:text-secondary transition-colors">
                  {res.title}
                </h4>

                <p className="text-xs text-slate-500 font-normal leading-relaxed mt-2.5">
                  {res.desc}
                </p>
              </div>

              {/* Bottom Action Footer */}
              <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
                <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> {res.downloads}
                </span>
                
                <button
                  onClick={() => handleDownloadClick(res)}
                  className="bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold py-2 px-3.5 flex items-center gap-1 transition focus:outline-none cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" /> Download Free
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Lead Capture Modal popover */}
        {selectedResource && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
              onClick={() => { if (!isSubmitting) setSelectedResource(null); }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            />

            {/* Content Container */}
            <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl bg-white p-6 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
              
              {!isSuccess ? (
                <>
                  {/* Close */}
                  <button
                    onClick={() => setSelectedResource(null)}
                    disabled={isSubmitting}
                    className="absolute top-4 right-4 text-slate-400 hover:text-slate-655 transition cursor-pointer p-0.5 rounded-full hover:bg-slate-50"
                  >
                    <XIcon className="w-5 h-5" />
                  </button>

                  <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                    <div className="h-10 w-10 bg-blue-50 text-secondary rounded-lg flex items-center justify-center">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-extrabold text-slate-900 leading-tight">
                        Download Revision Kit
                      </h4>
                      <p className="text-xs text-slate-500 font-normal">
                        Enter parent details to receive download link
                      </p>
                    </div>
                  </div>

                  {/* Resource details */}
                  <div className="my-4 bg-slate-50 border border-slate-100 p-3.5 rounded-lg">
                    <span className="text-[9px] font-bold text-secondary uppercase tracking-wider block mb-1">
                      Target File:
                    </span>
                    <h5 className="text-xs font-bold text-slate-800 leading-tight">
                      {selectedResource.title}
                    </h5>
                    <span className="text-[9px] text-slate-400 font-mono mt-1 block">
                      File Size: {selectedResource.size}
                    </span>
                  </div>

                  {/* Form inputs */}
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Parent Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                          type="email"
                          placeholder="parent@gmail.com"
                          className={`w-full text-xs py-2.5 pl-10 pr-4 rounded-lg border focus:outline-none focus:ring-2 focus:ring-secondary/20 ${
                            errors.email ? "border-red-500" : "border-slate-200"
                          }`}
                          {...register("email")}
                        />

                      </div>
                      {errors.email && (
                        <p className="text-[10px] text-red-500 mt-1 font-semibold">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        WhatsApp Contact Number
                      </label>
                      <div className="relative">
                        <input
                          type="tel"
                          placeholder="e.g. 9876543210"
                          className={`w-full text-xs py-2.5 px-4 rounded-lg border focus:outline-none focus:ring-2 focus:ring-secondary/20 ${
                            errors.phone ? "border-red-500" : "border-slate-200"
                          }`}
                          {...register("phone")}
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-[10px] text-red-500 mt-1 font-semibold">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <Button
                        type="submit"
                        variant="secondary"
                        size="md"
                        disabled={isSubmitting}
                        className="w-full text-xs py-2.5 font-bold flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/10"
                      >
                        {isSubmitting ? "Generating Link..." : "Get Instant Download link"}
                      </Button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="text-center py-6 space-y-4">
                  <div className="h-12 w-12 bg-emerald-50 text-emerald-500 border border-emerald-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-extrabold text-slate-900 leading-tight">
                      Download Link Dispatched!
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-normal mt-1.5">
                      The PDF download link has been dispatched to your email and WhatsApp contact. Check your inbox in 1 minute.
                    </p>
                  </div>

                  <div className="p-3.5 bg-slate-900 text-white rounded-lg text-left border border-slate-800 text-[11px] animate-pulse">
                    <span className="font-bold text-accent">Exclusive Bonus Offer:</span> We are redirecting you to book a Free 1-Hour baseline Diagnostic Trial Class for your child. Slot locks instantly.
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

// Quick custom inline XIcon replacement to avoid compilation import edgecases
const XIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);
