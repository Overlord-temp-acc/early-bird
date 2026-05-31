"use client";

import React, { useState } from "react";
import { Check, Star, Play, Award, Users, BookOpen, Clock, Activity, MessageSquare } from "lucide-react";
import { Button } from "../ui/Button";
import { useAppContext } from "@/context/AppContext";
import { motion } from "framer-motion";

export const Hero: React.FC = () => {
  const { openDemoModal, setDemoSource } = useAppContext();
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [classroomTab, setClassroomTab] = useState<"math" | "physics">("math");

  const handleDemoClick = () => {
    setDemoSource("Hero Section Main CTA");
    openDemoModal();
  };

  const handlePlayDemoToggle = () => {
    setIsPlayingDemo(!isPlayingDemo);
  };

  return (
    <section className="relative bg-white pt-8 pb-16 md:pt-16 md:pb-24 overflow-hidden border-b border-slate-50">
      {/* Background soft grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Copy & Trust Pitch */}
          <div className="lg:col-span-6 space-y-6 md:space-y-8">
            {/* Stars Review Badge */}
            <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-full select-none">
              <div className="flex gap-0.5 text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-800 leading-none">
                ★ 4.9/5 Rated by over 10,000+ Indian Parents
              </span>
            </div>

            {/* Apple/Stripe-level Headline */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.08] tracking-tight">
                Build Strong Foundations. <br />
                <span className="text-secondary bg-clip-text">Achieve Exceptional Results.</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-xl">
                Personalized online tuition classes for students from Grade 4–12 with India's expert teachers, structured learning paths, weekly assessments, and measurable academic improvement.
              </p>
            </div>

            {/* Trust Badges Check grid */}
            <div className="grid grid-cols-2 gap-y-3 gap-x-4 max-w-lg">
              {[
                { title: "Experienced Faculty", desc: "Top 2% Qualified Tutors" },
                { title: "Live Interactive Classes", desc: "Real-time Double Doubt Solving" },
                { title: "Progress Tracking", desc: "Continuous Mastery Metrics" },
                { title: "Parent Reports", desc: "Detailed Bi-Weekly Feedback" },
              ].map((badge, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <div className="h-5 w-5 rounded-full bg-brand-success/10 flex items-center justify-center text-brand-success flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-850 leading-snug">{badge.title}</h5>
                    <p className="text-[10px] text-slate-450 leading-none">{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                variant="secondary"
                size="xl"
                onClick={handleDemoClick}
                className="shadow-lg shadow-blue-500/15"
              >
                Book Free Demo Class
              </Button>
              <Button
                variant="outline"
                size="xl"
                onClick={() => {
                  const el = document.getElementById("programs");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Explore Programs
              </Button>
            </div>

            {/* Sub-CTA microcopy */}
            <p className="text-xs text-slate-450 flex items-center gap-1.5">
              <span>No credit card required.</span>
              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
              <span>100% Free 1-Hour Session.</span>
              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
              <span className="text-secondary font-bold hover:underline cursor-pointer" onClick={handleDemoClick}>Reserve slot →</span>
            </p>
          </div>

          {/* Right Column - Premium Live Workspace Preview Simulation */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              
              {/* Decorative Accent Badges behind container */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl -z-10" />
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl -z-10" />

              {/* Classroom Platform Frame */}
              <div className="bg-slate-900 rounded-2xl shadow-2xl border border-slate-800 overflow-hidden text-slate-200">
                
                {/* Platform Header */}
                <div className="bg-slate-950 px-4 py-3 flex items-center justify-between border-b border-slate-850">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500 inline-block"></span>
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-500 inline-block"></span>
                    <span className="h-2.5 w-2.5 rounded-full bg-green-500 inline-block"></span>
                    <span className="text-xs font-semibold text-slate-450 ml-2 font-mono">
                      EarlyBird_Live_Room_2026.app
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 bg-red-950 border border-red-800 text-red-400 font-bold px-2 py-0.5 rounded text-[10px] uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-ping inline-block"></span> Live Session
                  </span>
                </div>

                {/* Workspace Split View */}
                <div className="grid grid-cols-1 sm:grid-cols-12 h-auto sm:h-[350px]">
                  
                  {/* Left Side: Dynamic Animated Interactive Board (8 Columns) */}
                  <div className="sm:col-span-8 bg-slate-900 p-4 relative flex flex-col justify-between border-r border-slate-850">
                    
                    {/* Top Subject Tab selection */}
                    <div className="flex gap-1.5 pb-2">
                      <button
                        onClick={() => setClassroomTab("math")}
                        className={`px-2.5 py-1 text-[10px] font-bold rounded cursor-pointer transition ${
                          classroomTab === "math"
                            ? "bg-slate-800 text-white border border-slate-700"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        Syllabus: Quadratic Equations
                      </button>
                      <button
                        onClick={() => setClassroomTab("physics")}
                        className={`px-2.5 py-1 text-[10px] font-bold rounded cursor-pointer transition ${
                          classroomTab === "physics"
                            ? "bg-slate-800 text-white border border-slate-700"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        Syllabus: Ray Optics
                      </button>
                    </div>

                    {/* Active board graphic content */}
                    <div className="flex-1 flex flex-col justify-center items-center">
                      {classroomTab === "math" ? (
                        <div className="w-full text-center space-y-2 font-mono">
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1 }}
                            className="text-xs text-blue-300"
                          >
                            {"// Step 1: Standard Form Equation"}
                          </motion.div>
                          <div className="text-xl font-extrabold text-white bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
                            ax² + bx + c = 0
                          </div>
                          <div className="text-xs text-accent">
                            {"Quadratic Formula derived via completion of squares:"}
                          </div>
                          <div className="text-sm font-bold text-slate-300 bg-slate-950/20 py-1.5 rounded">
                            x = (-b ± √(b² - 4ac)) / 2a
                          </div>
                        </div>
                      ) : (
                        <div className="w-full text-center space-y-2 font-mono">
                          <div className="text-xs text-amber-300">
                            {"// Snell's Law of Refraction"}
                          </div>
                          <div className="text-xl font-extrabold text-white bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
                            n₁ sin(θ₁) = n₂ sin(θ₂)
                          </div>
                          <div className="text-xs text-slate-450">
                            {"Critical Angle: θc = arcsin(n₂/n₁) where n₁ > n₂"}
                          </div>
                          <div className="text-sm font-bold text-slate-300 bg-slate-950/20 py-1.5 rounded">
                            Total Internal Reflection active!
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Bottom Whiteboard controls bar */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-850/50 text-[10px] text-slate-400">
                      <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5 text-blue-400" /> Interactive Canvas</span>
                      <span className="text-slate-500">Board Zoom: 100%</span>
                    </div>

                  </div>

                  {/* Right Side: Faculty & Controls (4 Columns) */}
                  <div className="sm:col-span-4 bg-slate-950 p-3 flex flex-col justify-between">
                    
                    {/* Faculty Feed View Box */}
                    <div className="space-y-2">
                      <div className="relative rounded-lg overflow-hidden border border-slate-800 bg-slate-900 aspect-video flex items-center justify-center">
                        {/* Mock Avatar Teacher Graphic */}
                        <div className="text-center p-2">
                          <div className="h-9 w-9 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 flex items-center justify-center font-extrabold mx-auto text-xs">
                            EB
                          </div>
                          <div className="text-[10px] font-bold text-white mt-1">Prof. Amit Sengupta</div>
                          <div className="text-[8px] text-slate-400">IIT Kharagpur Alumnus</div>
                        </div>
                        
                        <span className="absolute bottom-1 left-1 bg-slate-950/80 px-1 py-0.2 rounded text-[8px] font-bold text-slate-300 flex items-center gap-0.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse"></span> Teacher Feed
                        </span>
                      </div>

                      {/* Mock Student Frame */}
                      <div className="relative rounded-lg overflow-hidden border border-slate-800 bg-slate-900 aspect-video flex items-center justify-center">
                        <div className="text-center p-2">
                          <div className="h-7 w-7 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 flex items-center justify-center font-extrabold mx-auto text-xs">
                            AJ
                          </div>
                          <div className="text-[9px] font-bold text-white mt-0.5">Aditya J.</div>
                          <div className="text-[7px] text-emerald-400">Mastery Score: 95%</div>
                        </div>
                        <span className="absolute bottom-1 left-1 bg-slate-950/80 px-1 py-0.2 rounded text-[8px] font-bold text-slate-300">
                          Student (You)
                        </span>
                      </div>
                    </div>

                    {/* Chat Board preview */}
                    <div className="flex-1 bg-slate-900/60 rounded-md p-1.5 border border-slate-850 my-2 text-[9px] space-y-1.5 overflow-hidden flex flex-col justify-end">
                      <div className="text-slate-400">
                        <span className="font-extrabold text-blue-400">Prof. Amit:</span> Aditya, does Snell's Law apply if angle is 90°?
                      </div>
                      <div className="text-slate-350">
                        <span className="font-extrabold text-amber-400">Aditya (You):</span> No, since sin(90°) is 1, ray propagates straight along boundary.
                      </div>
                    </div>

                    {/* Buttons Controls */}
                    <div className="grid grid-cols-2 gap-1.5 text-[9px] font-semibold">
                      <Button
                        variant="accent"
                        size="sm"
                        onClick={handlePlayDemoToggle}
                        className="py-1 text-[8px] font-bold uppercase tracking-wider flex items-center justify-center gap-0.5"
                      >
                        <Play className="w-2.5 h-2.5 fill-current" /> {isPlayingDemo ? "Pause" : "Play Demo"}
                      </Button>
                      <button
                        onClick={handleDemoClick}
                        className="bg-slate-800 hover:bg-slate-700 text-white rounded text-[8px] py-1 cursor-pointer transition text-center focus:outline-none"
                      >
                        Interact
                      </button>
                    </div>

                  </div>

                </div>

                {/* Live Room Info Footer */}
                <div className="bg-slate-950 px-4 py-2 border-t border-slate-850 flex items-center justify-between text-[10px] text-slate-400">
                  <div className="flex gap-4">
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-blue-400" /> Class Capacity: 1:1 Individual</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-amber-400" /> Session: 60 mins</span>
                  </div>
                  <span className="text-emerald-400 font-bold bg-emerald-950 border border-emerald-900 px-1.5 py-0.2 rounded">Optimal Signal</span>
                </div>

              </div>

            </div>
          </div>

        </div>

        {/* Brand Bottom Metrics Stripe */}
        <div className="mt-16 border-t border-slate-100 pt-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center lg:text-left">
          {[
            { label: "Active Students Enrolled", value: "25,000+", icon: <Users className="w-5 h-5 text-secondary" /> },
            { label: "Measured Success Rate", value: "98.2%", icon: <Award className="w-5 h-5 text-accent" /> },
            { label: "Subjects Offered (Grades 4-12)", value: "12+", icon: <BookOpen className="w-5 h-5 text-secondary" /> },
            { label: "Verified Expert Tutors", value: "250+", icon: <Clock className="w-5 h-5 text-accent" /> },
          ].map((stat, idx) => (
            <div key={idx} className="flex flex-col lg:flex-row items-center gap-3 justify-center lg:justify-start">
              <div className="h-10 w-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center">
                {stat.icon}
              </div>
              <div>
                <div className="text-2xl font-black text-slate-900 leading-tight">{stat.value}</div>
                <div className="text-xs text-slate-500 font-normal">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
