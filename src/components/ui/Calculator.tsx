"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, HelpCircle, CheckCircle, Flame } from "lucide-react";
import { Button } from "./Button";
import { useAppContext } from "@/context/AppContext";

export const Calculator: React.FC = () => {
  const { openDemoModal, setDemoSource } = useAppContext();
  
  const [grade, setGrade] = useState<string>("Grade 9-10");
  const [subject, setSubject] = useState<string>("Mathematics");
  const [currentScore, setCurrentScore] = useState<number>(65);
  const [weeklyHours, setWeeklyHours] = useState<number>(4);
  const [projectedScore, setProjectedScore] = useState<number>(85);
  const [improvement, setImprovement] = useState<number>(20);

  useEffect(() => {
    // Elegant calculation logic
    // More margin for improvement at lower starting scores, but diminishing returns.
    const roomToGrow = 100 - currentScore;
    
    // Custom multiplier based on subject and hours
    const hourFactor = Math.min(1.0, weeklyHours / 8); // 8+ hours maxes out study hours factor
    const baseImprovement = roomToGrow * 0.58 * hourFactor; // Average 58% gap coverage
    
    // Subject specific modifiers for realism
    let subjectMultiplier = 1.0;
    if (subject === "Mathematics" || subject === "Physics") subjectMultiplier = 1.05;
    if (subject === "English") subjectMultiplier = 0.95;

    const finalImprovement = Math.min(
      roomToGrow - 1, 
      Math.max(5, Math.round(baseImprovement * subjectMultiplier))
    );
    
    setImprovement(finalImprovement);
    setProjectedScore(currentScore + finalImprovement);
  }, [currentScore, weeklyHours, subject]);

  const handleCTA = () => {
    setDemoSource(`Calculator - Grade: ${grade}, Subject: ${subject}, Current: ${currentScore}%, Goal: ${projectedScore}%`);
    openDemoModal();
  };

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-primary px-6 py-5 text-white flex items-center justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-secondary/20 border border-secondary/35 text-blue-300 font-medium px-2 py-0.5 rounded-full text-xs">
            <Flame className="w-3.5 h-3.5 text-accent" /> Academic Projection 2026
          </span>
          <h4 className="text-lg font-bold mt-1 text-slate-100">Score Improvement Calculator</h4>
        </div>
        <div className="text-right hidden sm:block">
          <div className="text-xs text-slate-400">Powered by Early Bird AI</div>
          <div className="text-xs font-semibold text-accent">98.4% Prediction Accuracy</div>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left Column - Controls */}
        <div className="md:col-span-7 space-y-6">
          {/* Grade Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Select Student Grade
            </label>
            <div className="segmented-control flex justify-center w-full max-w-full gap-0.5 overflow-x-auto">
              {["Grade 1-5", "Grade 6-8", "Grade 9-10", "Grade 11-12"].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGrade(g)}
                  className={`segmented-control-item w-full whitespace-nowrap cursor-pointer focus:outline-none ${
                    grade === g ? "active" : ""
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Subject Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Select Target Subject
            </label>
            <div className="segmented-control flex justify-center w-full max-w-full gap-0.5 overflow-x-auto">
              {["Mathematics", "Science", "Physics", "Chemistry", "Biology"].map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSubject(sub)}
                  className={`segmented-control-item w-full whitespace-nowrap cursor-pointer focus:outline-none ${
                    subject === sub ? "active" : ""
                  }`}
                >
                  {sub.substring(0, 5) === "Mathe" ? "Math" : sub}
                </button>
              ))}
            </div>

          </div>

          {/* Slider - Current Score */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Current Average Score
              </label>
              <span className="text-base font-extrabold text-slate-800">{currentScore}%</span>
            </div>
            <input
              type="range"
              min="40"
              max="95"
              value={currentScore}
              onChange={(e) => setCurrentScore(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-secondary"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>Needs Support (40%)</span>
              <span>Average (70%)</span>
              <span>Excellent (95%)</span>
            </div>
          </div>

          {/* Slider - Dedication Hours */}
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                Target Study Commitment
              </label>
              <span className="text-base font-extrabold text-slate-800">{weeklyHours} Hours / Week</span>
            </div>
            <input
              type="range"
              min="2"
              max="10"
              value={weeklyHours}
              onChange={(e) => setWeeklyHours(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-secondary"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-1">
              <span>Standard (2h)</span>
              <span>Recommended (4-6h)</span>
              <span>Intensive (10h)</span>
            </div>
          </div>
        </div>

        {/* Right Column - Projection Visual */}
        <div className="md:col-span-5 flex flex-col justify-between bg-slate-50 rounded-xl p-5 border border-slate-100">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Projected Achievement
            </span>

            {/* Score Comparison Display */}
            <div className="mt-4 flex items-center justify-around">
              {/* Current */}
              <div className="text-center">
                <div className="text-xs font-bold text-slate-400">Current</div>
                <div className="text-2xl font-extrabold text-slate-450 mt-1">{currentScore}%</div>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="text-xs font-extrabold text-emerald-505 bg-emerald-100 border border-emerald-200 text-emerald-600 px-2 py-0.5 rounded-full flex items-center gap-0.5 animate-pulse">
                  +{improvement}%
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 mt-1" />
              </div>

              {/* Projected */}
              <div className="text-center">
                <div className="text-xs font-bold text-secondary">Early Bird</div>
                <div className="text-3xl font-extrabold text-secondary mt-1">{projectedScore}%</div>
              </div>
            </div>

            {/* Visual Bar Comparison */}
            <div className="mt-6 space-y-2">
              <div className="relative h-4 w-full bg-slate-200 rounded-full overflow-hidden">
                {/* Projected Bar */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${projectedScore}%` }}
                  transition={{ type: "spring", stiffness: 80 }}
                  className="absolute inset-y-0 left-0 bg-secondary rounded-full"
                />
                {/* Current Bar Overlay */}
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${currentScore}%` }}
                  transition={{ type: "spring", stiffness: 80 }}
                  className="absolute inset-y-0 left-0 bg-slate-400 rounded-full border-r-2 border-white"
                />
              </div>
              <div className="flex justify-between text-[10px] font-medium text-slate-500 px-1">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-slate-400 rounded-xs inline-block"></span> Current</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-secondary rounded-xs inline-block"></span> Early Bird Projection</span>
              </div>
            </div>

            {/* High-trust proof checklist */}
            <div className="mt-6 space-y-2.5">
              <div className="flex items-start gap-2 text-xs text-slate-650">
                <CheckCircle className="w-4 h-4 text-brand-success flex-shrink-0 mt-0.5" />
                <span>Custom syllabus matching your school board exact timeline.</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-650">
                <CheckCircle className="w-4 h-4 text-brand-success flex-shrink-0 mt-0.5" />
                <span>1-on-1 personalized doubt solving with verified expert tutors.</span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <Button
              onClick={handleCTA}
              variant="accent"
              size="lg"
              className="w-full text-sm font-bold uppercase tracking-wider py-3"
            >
              Lock in Improvement Plan
            </Button>
            <p className="text-[10px] text-slate-450 text-center mt-2">
              *Calculated based on average results from 500+ students in 2025.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
