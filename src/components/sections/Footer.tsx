"use client";

import React from "react";
import { GraduationCap, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

export const Footer: React.FC = () => {
  const { openDemoModal, setDemoSource } = useAppContext();

  const handleDemoClick = () => {
    setDemoSource("Footer Newsletter / General CTA");
    openDemoModal();
  };

  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-12 border-t border-slate-800 relative select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Logo Column (4 Columns) */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#" className="flex items-center gap-2 group">
              <div className="h-9 w-9 rounded-lg bg-secondary flex items-center justify-center text-white shadow-md">
                <GraduationCap className="h-5.5 w-5.5" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-base font-extrabold text-white tracking-tight uppercase">
                  Early Bird
                </span>
                <span className="text-[9px] font-bold text-accent tracking-widest uppercase -mt-0.5">
                  Online Academy
                </span>
              </div>
            </a>
            <p className="text-xs text-slate-400 font-normal leading-relaxed max-w-sm">
              India's premium, trust-dominant online tuition academy. Building strong concept foundations and driving exceptional board results for Grades 4–12 with verified subject experts.
            </p>
            <div className="pt-2">
              <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider bg-emerald-950 border border-emerald-900 px-3 py-1 rounded-full">
                ★ Approved Academic Partner 2026
              </span>
            </div>
          </div>

          {/* Programs Column (2 Columns) */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="text-xs font-bold text-white uppercase tracking-wider">Programs</h5>
            <ul className="space-y-2 text-xs font-medium">
              <li><a href="#programs" className="hover:text-white transition">Junior School (Grade 4-5)</a></li>
              <li><a href="#programs" className="hover:text-white transition">Middle School (Grade 6-8)</a></li>
              <li><a href="#programs" className="hover:text-white transition">Secondary Board Prep</a></li>
              <li><a href="#programs" className="hover:text-white transition">Senior Stream Spec</a></li>
              <li><a href="#programs" className="hover:text-white transition">Class 10 & 12 Boards</a></li>
              <li><a href="#programs" className="hover:text-white transition">Junior Olympiads</a></li>
            </ul>
          </div>

          {/* Resources Column (2 Columns) */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="text-xs font-bold text-white uppercase tracking-wider">Resources</h5>
            <ul className="space-y-2 text-xs font-medium">
              <li><a href="#resources" className="hover:text-white transition">Math Formula sheets</a></li>
              <li><a href="#resources" className="hover:text-white transition">Physics derivations</a></li>
              <li><a href="#resources" className="hover:text-white transition">2026 Study Planner</a></li>
              <li><a href="#resources" className="hover:text-white transition">Sunday mock test logs</a></li>
              <li><a href="#resources" className="hover:text-white transition">Parent alignment kits</a></li>
              <li><a href="#resources" className="hover:text-white transition">Free Worksheets</a></li>
            </ul>
          </div>

          {/* Company Column (2 Columns) */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="text-xs font-bold text-white uppercase tracking-wider">Company</h5>
            <ul className="space-y-2 text-xs font-medium">
              <li><a href="#why-earlybird" className="hover:text-white transition">Why Early Bird</a></li>
              <li><a href="#teachers" className="hover:text-white transition font-semibold text-secondary">Verified Faculty</a></li>
              <li><a href="#results" className="hover:text-white transition">Success metrics</a></li>
              <li><a href="#results-stories" className="hover:text-white transition">Parent Testimonials</a></li>
              <li><a href="#" className="hover:text-white transition">Academic board</a></li>
              <li><a href="#" className="hover:text-white transition">Careers</a></li>
            </ul>
          </div>

          {/* Contact Column (2 Columns) */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="text-xs font-bold text-white uppercase tracking-wider">Contact</h5>
            <ul className="space-y-3.5 text-xs font-medium">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                <a href="mailto:admissions@earlybird.in" className="hover:text-white transition break-all">
                  admissions@earlybird.in
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                <a href="tel:+919876543210" className="hover:text-white transition">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
                <span className="leading-snug">
                  4th Floor, Prestige Tech Plaza, Outer Ring Road, Bengaluru, 560103
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer bottom bar */}
        <div className="mt-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
          <div>
            © {new Date().getFullYear()} Early Bird Educational Services Pvt. Ltd. All rights reserved.
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
            <a href="#" className="hover:text-white transition">Refund Guidelines</a>
            <a href="#" className="hover:text-white transition">Cookie Preferences</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
