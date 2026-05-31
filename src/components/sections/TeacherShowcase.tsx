"use client";

import React, { useState } from "react";
import { CheckCircle, Award, Briefcase, GraduationCap, Calendar, Clock, Star } from "lucide-react";
import { Button } from "../ui/Button";
import { useAppContext } from "@/context/AppContext";

interface TeacherData {
  id: number;
  name: string;
  avatarInitials: string;
  role: string;
  qualification: string;
  experience: string;
  specialization: string;
  achievement: string;
  rating: string;
  slots: string[];
}

const TEACHERS_DATA: TeacherData[] = [
  {
    id: 1,
    name: "Dr. Ananya Roy",
    avatarInitials: "AR",
    role: "Head of Chemistry",
    qualification: "Ph.D. in Chemistry (IIT Bombay)",
    experience: "12+ Years Teaching",
    specialization: "Organic Carbon Chains & Kinetics",
    achievement: "Former CBSE Board Examiner Correcting papers",
    rating: "4.95 (180+ Reviews)",
    slots: ["Mon 4:00 PM", "Wed 6:00 PM", "Fri 4:00 PM"],
  },
  {
    id: 2,
    name: "Prof. Amit Sengupta",
    avatarInitials: "AS",
    role: "Senior Physics Faculty",
    qualification: "M.Tech (IIT Kharagpur)",
    experience: "9+ Years Teaching",
    specialization: "Classical Mechanics & Ray Optics",
    achievement: "Trained 50+ students scoring a perfect 100/100 in Board Examinations",
    rating: "4.92 (220+ Reviews)",
    slots: ["Tue 5:00 PM", "Thu 5:00 PM", "Sat 11:00 AM"],
  },
  {
    id: 3,
    name: "Ms. Shalini Iyer",
    avatarInitials: "SI",
    role: "Mathematics Master Tutor",
    qualification: "M.Sc. Mathematics (Delhi University)",
    experience: "8+ Years Teaching",
    specialization: "Calculus, Trigo & Algebra foundations",
    achievement: "100% of students scored 90%+ in 2025 Board Exams",
    rating: "4.97 (310+ Reviews)",
    slots: ["Mon 6:00 PM", "Thu 6:00 PM", "Sat 4:00 PM"],
  },
  {
    id: 4,
    name: "Mr. Roger K.",
    avatarInitials: "RK",
    role: "Senior English Faculty",
    qualification: "MA English Literature (Cambridge Alumnus)",
    experience: "10+ Years Teaching",
    specialization: "Critical Essay Analysis & Grammar logic",
    achievement: "Consultant for leading national educational journals",
    rating: "4.89 (150+ Reviews)",
    slots: ["Wed 5:00 PM", "Fri 6:05 PM", "Sun 10:00 AM"],
  },
];

export const TeacherShowcase: React.FC = () => {
  const { openDemoModal, setDemoSource } = useAppContext();
  const [selectedTeacher, setSelectedTeacher] = useState<TeacherData>(TEACHERS_DATA[0]);
  const [activeSlot, setActiveSlot] = useState<string | null>(null);

  const handleBooking = (slot: string) => {
    setActiveSlot(slot);
    setDemoSource(`Tutor Booking Widget: ${selectedTeacher.name} - Slot: ${slot}`);
    
    // Simulate slight delay for professional feedback
    setTimeout(() => {
      openDemoModal();
      setActiveSlot(null);
    }, 400);
  };

  return (
    <section id="teachers" className="py-16 md:py-24 bg-white scroll-mt-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-secondary uppercase tracking-widest">
            World-Class Faculty
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-none">
            Learn from the Top 2% Verified Academic Minds
          </h3>
          <p className="text-base text-slate-500 font-normal leading-relaxed">
            We perform rigorous background, credentials, and teaching-pedagogy verification on every tutor. Average experience exceeds 8+ years.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: List of Tutors (7 Columns) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {TEACHERS_DATA.map((teacher) => (
              <div
                key={teacher.id}
                onClick={() => setSelectedTeacher(teacher)}
                className={`rounded-2xl p-5 cursor-pointer transition-all duration-250 flex flex-col justify-between select-none ${
                  selectedTeacher.id === teacher.id
                    ? "bg-blue-50/50 shadow-[0_4px_20px_rgba(37,99,235,0.06)]"
                    : "bg-slate-50 hover:bg-slate-100/70"
                }`}
              >

                <div>
                  {/* Avatar Row */}
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-slate-150 border border-slate-200 text-slate-700 flex items-center justify-center font-black text-sm select-none">
                      {teacher.avatarInitials}
                    </div>
                    <div>
                      <h4 className="text-base font-extrabold text-slate-900 leading-tight">
                        {teacher.name}
                      </h4>
                      <p className="text-xs text-slate-500 font-normal">
                        {teacher.role}
                      </p>
                    </div>
                  </div>

                  {/* Credentials Bullet row */}
                  <div className="mt-4.5 space-y-2 text-xs text-slate-650 font-normal">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      <span className="truncate">{teacher.qualification}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      <span>{teacher.experience}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      <span className="truncate">{teacher.achievement}</span>
                    </div>
                  </div>
                </div>

                {/* Rating Footer */}
                <div className="mt-4 pt-3 border-t border-slate-50 flex justify-between items-center text-[10px]">
                  <span className="flex items-center gap-1 text-amber-500 font-extrabold"><Star className="w-3.5 h-3.5 fill-current" /> {teacher.rating}</span>
                  <span className="text-secondary font-bold hover:underline">Select Tutors Slot →</span>
                </div>

              </div>
            ))}
          </div>

          {/* Right Column: Live Booking Availability Widget (5 Columns) */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-100 rounded-2xl p-6">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Live Scheduling Widget
            </span>
            
            <h4 className="text-lg font-extrabold text-slate-900 mt-1 leading-tight">
              Tutor Availability Calendar
            </h4>

            {/* Selected Teacher Overview */}
            <div className="mt-5 p-4 bg-white border border-slate-100 rounded-xl flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center font-black text-xs select-none flex-shrink-0">
                {selectedTeacher.avatarInitials}
              </div>
              <div className="min-w-0">
                <h5 className="text-sm font-bold text-slate-900 truncate leading-snug">{selectedTeacher.name}</h5>
                <p className="text-xs text-slate-500 truncate leading-snug">{selectedTeacher.qualification}</p>
                <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-0.5 mt-0.5"><CheckCircle className="w-3.5 h-3.5" /> Specialization: {selectedTeacher.specialization}</span>
              </div>
            </div>

            {/* Select Slot */}
            <div className="mt-6">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2.5">
                Select An Available Trial Slot
              </span>
              <div className="space-y-2">
                {selectedTeacher.slots.map((slot, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleBooking(slot)}
                    disabled={activeSlot !== null}
                    className={`w-full py-3.5 px-4 rounded-xl flex items-center justify-between text-xs font-bold transition cursor-pointer text-left focus:outline-none disabled:opacity-50 ${
                      activeSlot === slot
                        ? "bg-secondary text-white"
                        : "bg-white hover:bg-slate-100/70 border border-slate-100 text-slate-750"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Calendar className={`w-4 h-4 ${activeSlot === slot ? "text-blue-200" : "text-slate-400"}`} />
                      {slot}
                    </span>
                    <span className="flex items-center gap-1 font-bold text-[10px] uppercase">
                      <Clock className={`w-3.5 h-3.5 ${activeSlot === slot ? "text-white" : "text-secondary"}`} /> Book Demo
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200/80">
              <p className="text-[10px] text-slate-450 leading-relaxed">
                *Selected time slots are reserved exclusively for the diagnostic baseline demo class. Once booked, a tutor matches via our coordinate desk and calls to confirm within 15 minutes.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
