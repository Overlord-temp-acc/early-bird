"use client";

import React from "react";

export const SocialProof: React.FC = () => {
  const BOARDS = [
    { name: "CBSE India", label: "CBSE" },
    { name: "ICSE / ISC", label: "ICSE" },
    { name: "IB Board", label: "IB WORLD" },
    { name: "Cambridge Int", label: "CAMBRIDGE" },
    { name: "State Boards", label: "STATE BOARD" },
    { name: "IIT Foundation", label: "IIT FOUNDATION" },
    { name: "NEET Prep", label: "NEET SPECIAL" },
    { name: "Olympiad Assoc", label: "OLYMPIAD" },
  ];

  return (
    <section className="bg-slate-50 border-y border-slate-100 py-6 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center mb-4">
          Structured alignment across major national and international educational boards
        </p>
        
        {/* Infinite Scroll ticker */}
        <div className="relative w-full overflow-hidden flex items-center">
          {/* Fades on left/right for seamless look */}
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

          <div className="animate-ticker flex gap-12 md:gap-20 items-center py-2">
            {/* Render items twice to support infinite loop */}
            {[...BOARDS, ...BOARDS, ...BOARDS].map((board, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 text-slate-400 font-extrabold text-sm tracking-widest uppercase opacity-75 hover:opacity-100 hover:text-secondary hover:scale-102 transition duration-200"
              >
                {/* Custom generic premium badge icon */}
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
                <span className="font-mono text-xs">{board.label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
