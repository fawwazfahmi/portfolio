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

import React from "react";
import { Quicksand } from "next/font/google";
import Link from "next/link";
import {
  Building2,
  Calendar,
  Copy,
  Globe,
  Linkedin,
  Mail,
  Paperclip,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/lib/projects";
import { experiences } from "@/lib/experiences";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import ContactMeSimple from "@/components/ContactMeSimple";
import { keywords, techStacks } from "@/lib/constants";

export default function Projects() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const handler = () => {
      let closest = "";
      let closestOffset = Infinity;

      projects.forEach((project) => {
        const slug = project.title.toLowerCase().replace(/\s+/g, "-");
        const el = document.getElementById(slug);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Distance from ~30% down the viewport
          const offset = Math.abs(rect.top - window.innerHeight * 0.3);

          if (offset < closestOffset) {
            closest = slug;
            closestOffset = offset;
          }
        }
      });

      if (closest) setActive(closest);
    };

    window.addEventListener("scroll", handler, { passive: true });
    handler(); // run once at mount

    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div className={` font-sans`}>
      {/* Navbar at top */}
      <Navbar />
      {/* Full-screen Hero */}
      <main className="mt-24 px-6 lg:px-32 ">
        <div className="flex flex-row justify-center dotted-pattern-bg-page">
          <div className="w-1/4 top-24  sticky self-start  py-16 hidden lg:block ">
            <FadeIn>
              <section className="relative border-2 rounded-xs m-4 border-foreground h-[calc(100vh-16rem)] flex flex-col bg-background">
                <h4 className="absolute -top-4 left-4 bg-background p-1 translate-z-14 font-spaceMono font-[700] text-base ">
                  Projects
                </h4>
                <ul className="flex flex-col translate-z-24 m-4 font-spaceMono tracking-tight font-[400] text-base">
                  {projects.map(({ title }) => {
                    const slug = title.toLowerCase().replace(/\s+/g, "-");

                    return (
                      <Link
                        key={slug}
                        href={`#${slug}`}
                        onClick={() => setActive(slug)} // 👈 force active update
                        className={` px-1 ${
                          active === slug
                            ? "bg-zinc-300 dark:bg-zinc-700 font-[700] hover:bg-zinc-200 dark:hover:bg-zinc-600"
                            : "hover:bg-zinc-300 dark:hover:bg-zinc-700"
                        } `}
                      >
                        <li key={slug} className="  ">
                          {title}
                        </li>
                      </Link>
                    );
                  })}
                </ul>
              </section>
            </FadeIn>
          </div>
          <div className="flex flex-col lg:w-2/3   py-16 ">
            {projects.map(
              ({ title, description, stack, points, figmaUrl, images }) => {
                const slug = title.toLowerCase().replace(/\s+/g, "-");
                return (
                  <FadeIn key={slug}>
                    <div
                      id={slug}
                      className={`relative ${
                        active === slug ? "shadow-lg" : ""
                      } border-2 rounded-xs m-4 border-foreground scroll-mt-48 bg-background`}
                    >
                      <h4 className="absolute -top-4 left-4 bg-background p-1 translate-z-14 font-spaceMono font-[700] text-base hidden lg:block">
                        Info
                      </h4>
                      <h4 className="absolute -top-4 left-4 bg-background p-1 translate-z-14 font-spaceMono font-[700] text-base block lg:hidden  truncate max-w-full">
                        {title}
                      </h4>
                      <div className="flex flex-col lg:flex-row  mt-2">
                        <div className="relative border-2 rounded-xs m-4 border-foreground flex-1  group">
                          <h4 className="absolute -top-4 left-4 bg-background p-1 translate-z-14 font-spaceMono font-[700] text-base ">
                            Description
                          </h4>
                          <p className="translate-z-24 m-4 font-spaceMono tracking-tight font-[400] text-base group-hover:bg-zinc-200 dark:group-hover:bg-zinc-700 text-foreground">
                            {description}
                          </p>
                        </div>
                        <div className="relative border-2 rounded-xs m-4 border-foreground flex-1">
                          <h4 className="absolute -top-4 left-4 bg-background p-1 translate-z-14 font-spaceMono font-[700] text-base ">
                            Stacks
                          </h4>
                          <ul className="flex flex-row translate-z-24 m-4 font-spaceMono font-[400] text-base gap-2">
                            {stack
                              .filter((tech) => techStacks[tech.toLowerCase()]) // only valid tech
                              .map((tech) => (
                                <Image
                                  className="hover:bg-zinc-200 dark:hover:bg-zinc-700          hover:scale-105 transition-transform duration-500 ease-in-out "
                                  key={tech}
                                  src={techStacks[tech.toLowerCase()]}
                                  alt={`${tech} logo`}
                                  width={30}
                                  height={30}
                                />
                              ))}
                          </ul>
                        </div>
                      </div>
                      <div className="relative border-2 rounded-xs m-4 border-foreground flex-1 ">
                        <h4 className="absolute -top-4 left-4 bg-background p-1 translate-z-14 font-spaceMono font-[700] text-base ">
                          Details
                        </h4>

                        <div className="flex flex-col p-4  gap-4">
                          {images && (
                            <div className="relative  h-[35vh]  rounded-xs w-full bg-zinc-300 dark:bg-zinc-800 md:shrink-0">
                              <Image
                                src={images}
                                fill
                                quality={100}
                                alt={`Cover image for ${title}`}
                                className="object-cover md:object-contain object-center absolute p-2"
                              />
                            </div>
                          )}
                          <ul className="list-disc ml-4">
                            {points.map((point, index) => {
                              // Split the point into words and wrap keywords with <strong>
                              const highlighted = point
                                .split(/(\s+)/)
                                .map((word, i) => {
                                  // Clean the word for comparison (remove punctuation)
                                  const clean = word
                                    .replace(/[^\p{L}\p{N}]+/gu, "")
                                    .toLowerCase();

                                  if (keywords.includes(clean)) {
                                    return (
                                      <span
                                        key={i}
                                        className="font-[700] text-[#BA31BD]"
                                      >
                                        {word}
                                      </span>
                                    );
                                  }

                                  return word;
                                });

                              return (
                                <li
                                  key={`${index} ${title}`}
                                  className="hover:bg-zinc-200 dark:hover:bg-zinc-800 font-spaceMono tracking-tight font-[400] text-base"
                                >
                                  {highlighted}
                                </li>
                              );
                            })}
                          </ul>
                          {figmaUrl && (
                            <iframe
                              className="w-full h-[50vh] rounded-xs bg-zinc-200 dark:bg-zinc-800"
                              src={figmaUrl}
                              allowFullScreen
                              loading="lazy"
                            ></iframe>
                          )}
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                );
              }
            )}
          </div>
        </div>
        <ContactMeSimple />
      </main>

      <Footer />
    </div>
  );
}
