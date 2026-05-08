"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AgencyIntro from "@/components/AgencyIntro";
import Services from "@/components/Services";
import CaseStudies from "@/components/CaseStudies";
import Results from "@/components/Results";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import LeadGen from "@/components/LeadGen";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import LoadingScreen from "@/components/LoadingScreen";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    const timer = setTimeout(() => setIsLoaded(true), 2500);
    return () => {
      lenis.destroy();
      clearTimeout(timer);
    };
  }, []);

  return (
    <>
      {!isLoaded && <LoadingScreen />}
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <AgencyIntro />
        <Services />
        <CaseStudies />
        <Results />
        <Process />
        <Testimonials />
        <LeadGen />
      </main>
      <Footer />
    </>
  );
}