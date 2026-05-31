"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, Sparkles, X } from "lucide-react";

interface EnrollmentAlert {
  id: number;
  name: string;
  city: string;
  action: string;
  target: string;
  time: string;
}

const ALERTS_DATA: EnrollmentAlert[] = [
  {
    id: 1,
    name: "Rajesh K.",
    city: "Mumbai",
    action: "booked a Free Demo",
    target: "Grade 9 Mathematics",
    time: "2 mins ago",
  },
  {
    id: 2,
    name: "Sunitha Sharma",
    city: "New Delhi",
    action: "enrolled their child in",
    target: "Grade 10 Physics Prep",
    time: "5 mins ago",
  },
  {
    id: 3,
    name: "Amit Patel",
    city: "Ahmedabad",
    action: "downloaded the",
    target: "Class 12 CBSE Formula Sheet",
    time: "8 mins ago",
  },
  {
    id: 4,
    name: "Dr. Meera Iyer",
    city: "Chennai",
    action: "booked a Free Demo",
    target: "Grade 6 Science class",
    time: "12 mins ago",
  },
  {
    id: 5,
    name: "Karan Johar",
    city: "Bengaluru",
    action: "enrolled in the",
    target: "IIT-JEE Foundation Program",
    time: "15 mins ago",
  },
  {
    id: 6,
    name: "Priya Sen",
    city: "Kolkata",
    action: "downloaded the",
    target: "Study Planner & Blueprint",
    time: "18 mins ago",
  },
];

export const NotificationToast: React.FC = () => {
  const [currentAlert, setCurrentAlert] = useState<EnrollmentAlert | null>(null);
  const [index, setIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show first alert after 6 seconds
    const startTimeout = setTimeout(() => {
      setCurrentAlert(ALERTS_DATA[0]);
      setIsVisible(true);
    }, 6000);

    return () => clearTimeout(startTimeout);
  }, []);

  useEffect(() => {
    if (!isVisible || currentAlert === null) return;

    // Wait 6 seconds showing the toast, then hide it
    const hideTimeout = setTimeout(() => {
      setIsVisible(false);
    }, 6000);

    return () => clearTimeout(hideTimeout);
  }, [isVisible, currentAlert]);

  useEffect(() => {
    if (isVisible) return;

    // After hiding, wait 5 seconds and load the next alert
    const nextTimeout = setTimeout(() => {
      const nextIndex = (index + 1) % ALERTS_DATA.length;
      setIndex(nextIndex);
      setCurrentAlert(ALERTS_DATA[nextIndex]);
      setIsVisible(true);
    }, 5000);

    return () => clearTimeout(nextTimeout);
  }, [isVisible, index]);

  return (
    <AnimatePresence>
      {isVisible && currentAlert && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9, transition: { duration: 0.2 } }}
          className="fixed bottom-20 left-4 z-40 max-w-sm w-[calc(100vw-32px)] bg-white rounded-xl border border-slate-100 shadow-2xl p-4 flex items-start gap-3 md:bottom-6 md:left-6"
        >
          {/* Active Live Pulse Badge */}
          <div className="flex-shrink-0 relative h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
            <Bell className="w-5 h-5" />
            <span className="absolute top-0 right-0 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-success opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-success"></span>
            </span>
          </div>

          {/* Text content */}
          <div className="flex-1 min-w-0 pr-4">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-slate-800 truncate">{currentAlert.name}</span>
              <span className="text-[10px] text-slate-400 bg-slate-100 px-1.5 py-0.2 rounded-xs uppercase font-semibold">
                {currentAlert.city}
              </span>
            </div>
            <p className="text-xs text-slate-650 mt-1 font-normal leading-tight">
              {currentAlert.action} <span className="font-semibold text-secondary">{currentAlert.target}</span>
            </p>
            <span className="text-[10px] text-slate-400 mt-1.5 block font-medium">
              {currentAlert.time}
            </span>
          </div>

          {/* Close button */}
          <button
            onClick={() => setIsVisible(false)}
            className="text-slate-400 hover:text-slate-600 transition cursor-pointer p-0.5 rounded-full hover:bg-slate-50"
            aria-label="Dismiss notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
