"use client";
import CompanyCarousel from "@/components/CompanyCarousel";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import FeaturedProject from "@/components/FeaturedProject";
import Image from "next/image";
import Testimonials from "@/components/Testimonials";
import ContactMe from "@/components/ContactMe";
import Footer from "@/components/Footer";
import { useEffect, useRef, useState } from "react";
import FadeIn from "@/components/FadeIn";
import Hero2 from "@/components/Hero2";

export default function Home() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    // Check dark mode only on client
    if (typeof document !== "undefined") {
      setIsDark(document.documentElement.classList.contains("dark"));

      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;

      console.log(window.matchMedia.toString);
      if (prefersDark) document.documentElement.classList.add("dark");
      document.querySelectorAll("*").forEach((el) => {
        el.setAttribute("draggable", "false");
      });
      console.log(document.documentElement.classList);
      console.log(
        document.documentElement.classList.contains("dark")
          ? "Dark mode"
          : "Light mode"
      );
    }
  }, []);
  return (
    <div className="font-sans">
      {/* Navbar at top */}
      <Navbar />
      {/* Full-screen Hero */}
      <main className="flex-1 overflow-y-auto snap-y snap-mandatory scroll-smooth">
        <Hero />

        {/* <FadeIn>
          <CompanyCarousel />
        </FadeIn> */}
        <FadeIn>
          <Services />
        </FadeIn>
        <FadeIn>
          <FeaturedProject />
        </FadeIn>
        <FadeIn>
          <Testimonials />
        </FadeIn>
        <FadeIn>
          <ContactMe />
        </FadeIn>
      </main>

      <Footer />
      {/* <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
        <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
          <Image
            className="dark:invert"
            src="/next.svg"
            alt="Next.js logo"
            width={180}
            height={38}
            priority
          />
          <ol className="font-mono list-inside list-decimal text-sm/6 text-center sm:text-left">
            <li className="mb-2 tracking-[-.01em]">
              gay sial kau Get started by editing{" "}
              <code className="bg-black/[.05] dark:bg-white/[.06] font-mono font-semibold px-1 py-0.5 rounded">
                src/app/page.js
              </code>
              .
            </li>
            <li className="tracking-[-.01em]">
              Save and see your changes instantly. gayyyyyyyyyyyyyy
            </li>
          </ol>

          <div className="flex gap-4 items-center flex-col sm:flex-row">
            <a
              className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
              href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                className="dark:invert"
                src="/vercel.svg"
                alt="Vercel logomark"
                width={20}
                height={20}
              />
              Deploy now
            </a>
            <a
              className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]"
              href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read our docs
            </a>
          </div>
        </main>
      </div> */}
    </div>
  );
}
