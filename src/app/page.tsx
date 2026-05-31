import React from "react";
import { AnnouncementBar } from "@/components/sections/AnnouncementBar";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { SocialProof } from "@/components/sections/SocialProof";
import { WhyEarlyBird } from "@/components/sections/WhyEarlyBird";
import { Results } from "@/components/sections/Results";
import { Programs } from "@/components/sections/Programs";
import { Subjects } from "@/components/sections/Subjects";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { TeacherShowcase } from "@/components/sections/TeacherShowcase";
import { Testimonials } from "@/components/sections/Testimonials";
import { Comparison } from "@/components/sections/Comparison";
import { Resources } from "@/components/sections/Resources";
import { FAQ } from "@/components/sections/FAQ";
import { Conversion } from "@/components/sections/Conversion";
import { Footer } from "@/components/sections/Footer";
import { ConversionOverlays } from "@/components/ui/ConversionOverlays";
import { NotificationToast } from "@/components/ui/NotificationToast";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-white flex flex-col justify-between">
      {/* 1. Top Scarcity Count announcement */}
      <AnnouncementBar />

      {/* 2. Premium sticky Navbar */}
      <Navbar />

      <main className="flex-1 w-full flex flex-col">
        {/* 3. Main Hero Pitches */}
        <Hero />

        {/* 4. Boards social ticker */}
        <SocialProof />

        {/* 5. 6 Core parent value cards */}
        <WhyEarlyBird />

        {/* 6. Success Metrics & Calculator widget */}
        <Results />

        {/* 7. Detailed program tiers */}
        <Programs />

        {/* 8. 12 responsive academic subjects grid */}
        <Subjects />

        {/* 9. Baseline diagnostic timeline map */}
        <HowItWorks />

        {/* 10. Verified faculty calendar widget */}
        <TeacherShowcase />

        {/* 11. Parent testimonial slider */}
        <Testimonials />

        {/* 12. Tuition comparative matrix audits */}
        <Comparison />

        {/* 13. Curated revision planner gates */}
        <Resources />

        {/* 14. 12 FAQs searchable accordion */}
        <FAQ />

        {/* 15. Premium final CTA conversion hooks */}
        <Conversion />
      </main>

      {/* 16. Corporate Footer contacts & compliance */}
      <Footer />

      {/* 17. Exit Intent, WhatsApp bubble, Dynamic Booking Form, and Mobile sticky panel */}
      <ConversionOverlays />

      {/* 18. Simulated Live activity toast loops */}
      <NotificationToast />
    </div>
  );
}
