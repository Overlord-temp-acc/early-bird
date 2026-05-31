"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowRight, GraduationCap } from "lucide-react";
import { Button } from "../ui/Button";
import { useAppContext } from "@/context/AppContext";
import { motion, AnimatePresence } from "framer-motion";


const MENU_ITEMS = [
  { label: "Home", href: "#" },
  { label: "Programs", href: "#programs" },
  { label: "Subjects", href: "#subjects" },
  { label: "Teachers", href: "#teachers" },
  { label: "Results", href: "#results" },
  { label: "Why Early Bird", href: "#why-earlybird" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const Navbar: React.FC = () => {
  const { openDemoModal, setDemoSource } = useAppContext();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDemoClick = (source: string) => {
    setDemoSource(source);
    setIsMobileMenuOpen(false);
    openDemoModal();
  };

  return (
    <>
      <header
        className={`sticky top-0 z-45 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 py-3"
            : "bg-white py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group focus:outline-none">
            <div className="h-9 w-9 rounded-lg bg-secondary flex items-center justify-center text-white shadow-md shadow-blue-500/25 group-hover:scale-105 transition-transform">
              <GraduationCap className="h-5.5 w-5.5" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-extrabold text-slate-900 tracking-tight leading-tight uppercase font-mono">
                Early Bird
              </span>
              <span className="text-[9px] font-bold text-accent tracking-widest leading-none uppercase -mt-0.5">
                Online Academy
              </span>
            </div>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center space-x-6 text-sm font-semibold text-slate-600">
            {MENU_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="hover:text-slate-900 transition duration-150 relative py-1 focus:outline-none after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-secondary hover:after:w-full after:transition-all after:duration-255"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleDemoClick("Navbar - Free Demo")}
            >
              Book Free Demo
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => handleDemoClick("Navbar - Enroll")}
              className="bg-primary text-white hover:bg-slate-800"
            >
              Enroll Now
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-50 focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.35 }}
              className="fixed inset-y-0 right-0 z-10 w-full max-w-xs bg-white p-6 shadow-xl flex flex-col justify-between border-l border-slate-100"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                  <a href="#" className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-secondary flex items-center justify-center text-white shadow-sm">
                      <GraduationCap className="h-4.5 w-4.5" />
                    </div>
                    <span className="text-sm font-black text-slate-900 tracking-tight uppercase">
                      Early Bird
                    </span>
                  </a>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1 rounded-full hover:bg-slate-100 text-slate-400 focus:outline-none cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Items */}
                <nav className="mt-8 flex flex-col space-y-4 font-semibold text-slate-700">
                  {MENU_ITEMS.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-base hover:text-slate-900 transition py-1"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Action Buttons */}
              <div className="mt-auto space-y-3 pb-4">
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => handleDemoClick("Mobile Nav - Free Demo")}
                  className="w-full text-center py-2.5"
                >
                  Book Free Demo
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => handleDemoClick("Mobile Nav - Enroll")}
                  className="w-full text-center py-2.5"
                >
                  Enroll Now
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </>
  );
};
