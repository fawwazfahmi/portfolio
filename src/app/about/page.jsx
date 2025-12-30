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
import { experiences } from "@/lib/experiences";

import {
  SiInstagram,
  SiFlutter,
  SiPhp,
  SiLaravel,
  SiEclipseide,
  SiReact,
  SiNextdotjs,
  SiJavascript,
  SiCplusplus,
  SiHtml5,
  SiCss,
  SiAndroidstudio,
  SiGithub,
  SiGitlab,
  SiFigma,
  SiTrello,
  SiJira,
} from "@icons-pack/react-simple-icons";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import ContactMeSimple from "@/components/ContactMeSimple";
import { keywords, skills, techStacks } from "@/lib/constants";

export default function About() {
  return (
    <div className={` font-sans`}>
      {/* Navbar at top */}
      <Navbar />
      {/* Full-screen Hero */}
      <main className="mt-24 px-6 lg:px-32 ">
        <div className="flex flex-col md:flex-row justify-center ">
          <div className="md:w-1/3 md:top-24  md:sticky md:self-start py-16 ">
            <FadeIn>
              <section className="flex flex-col justify-center items-center     md:items-start  ">
                <div className="text-center md:text-left  ">
                  <div className=" relative overflow-hidden mx-auto md:mx-0 w-60 h-60 rotate-[-2deg] aspect-square bg-zinc-800 hover:scale-110 delay-50 transition-all duration-500 hover:rotate-5 ease-in-out">
                    <Image
                      alt="self portait of fawwaz"
                      src={"/me2.jpg"}
                      style={{
                        objectFit: "cover",
                        transform: "scale(1.2)", // zoom
                        objectPosition: "center", // keep centered
                      }}
                      fill
                    />
                  </div>
                  <h4 className="text-2xl font-quicksand font-[700] mt-4 md:mt-1.5">
                    Muhd Fawwaz Fahmi bin Mohd Kafii
                  </h4>
                  <p className="sm:mt-1 font-quicksand font-[600] text-lg">
                    Software Engineer
                  </p>
                  <div className=" sm:mt-1.5 flex items-center justify-center md:justify-start gap-4 text-zinc-600 dark:text-zinc-200">
                    <Link
                      href="https://www.linkedin.com/in/fwzfhmy/"
                      target="_blank"
                    >
                      <Linkedin className="h-5 w-5 hover:scale-110 transition-all duration-300 ease-in-out delay-50 hover:text-[#BA31BD]" />
                    </Link>
                    <Link href="https://github.com/fawwazfahmi" target="_blank">
                      <SiGithub className="h-5 w-5 hover:scale-110 transition-all duration-300 ease-in-out delay-50 hover:text-[#BA31BD]" />
                    </Link>

                    <Link href="https://www.fawwaz.fun/" target="_blank">
                      <Globe className="h-5 w-5 hover:scale-110 transition-all duration-300 ease-in-out delay-50 hover:text-[#BA31BD]" />
                    </Link>
                    <Link
                      href="https://www.instagram.com/wxziee/"
                      target="_blank"
                    >
                      <SiInstagram className="h-5 w-5 hover:scale-110 transition-all duration-300 ease-in-out delay-50 hover:text-[#BA31BD]" />
                    </Link>
                  </div>
                  <div className="flex justify-center md:justify-start mt-4 md:mt-1.5 ">
                    <Link
                      href="/Resume Fawwaz Fahmi - latest August 2023.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-fit items-center bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900 rounded-full px-4 py-2  hover:scale-105  font-quicksand font-[700] transition-all duration-500 ease-in-out hover:underline
                decoration-2
                sm:mt-4
                text-xs
                underline-offset-2
                decoration-[#BA31BD]"
                    >
                      <Paperclip className=" w-3 h-3 mr-2" />
                      My resume
                    </Link>
                  </div>
                </div>
              </section>
            </FadeIn>
          </div>
          <div className="flex flex-col md:w-2/3  gap-8 md:py-16 ">
            <FadeIn>
              <section className="flex flex-col gap-4 ">
                <h5 className="font-quicksand font-[700] text-lg">
                  Hi, I’m Fawwaz 👋
                </h5>
                <p className="font-quicksand font-[400] text-base">
                  With a background that blends design, video production, and
                  coding, I bring both creativity and technical precision to
                  every project. From early 3D and visual design work to video
                  editing and now building high-performance web and mobile
                  applications, I’ve developed the skills to craft solutions
                  that are not only functional but also visually
                  engaging—helping clients turn ideas into impactful digital
                  experiences.
                </p>
              </section>
            </FadeIn>

            <FadeIn>
              <section className="flex flex-col gap-4">
                <h5 className="font-quicksand font-[700] text-3xl">Skills</h5>
                <div className="flex flex-col gap-6">
                  {/* Programming */}
                  <div>
                    <h6 className="text-base font-[600] font-quicksand  mb-2">
                      Programming & Frameworks
                    </h6>
                    <div className="flex flex-wrap gap-2">
                      {skills.programming.map(({ name, icon: Icon }) => (
                        <Badge
                          key={name}
                          className="flex items-center gap-1 text-sm hover:scale-105  transition-all ease-in-out dark:bg-zinc-50 font-quicksand font-[600] hover:text-background hover:bg-foreground bg-zinc-500 "
                        >
                          {Icon && <Icon size={15} />}
                          {name}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Tools */}
                  <div>
                    <h6 className="text-base font-[600] mb-2 font-quicksand">
                      Tools & Platforms
                    </h6>
                    <div className="flex flex-wrap gap-2">
                      {skills.tools.map(({ name, icon: Icon }) => (
                        <Badge
                          key={name}
                          className="flex items-center gap-1 text-sm hover:scale-105 transition-all ease-in-out dark:bg-zinc-50  font-quicksand font-[600] hover:text-background hover:bg-foreground bg-zinc-500 "
                        >
                          {Icon && <Icon size={15} />}
                          {name}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Soft Skills */}
                  <div>
                    <h6 className="text-base font-[600] mb-2 font-quicksand">
                      Soft Skills
                    </h6>
                    <div className="flex flex-wrap gap-2">
                      {skills.soft.map(({ name }) => (
                        <Badge
                          key={name}
                          className="flex items-center gap-1 text-sm hover:scale-105 transition-all ease-in-out dark:bg-zinc-50  font-[600] font-quicksand hover:text-background hover:bg-foreground bg-zinc-500 "
                        >
                          {name}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Spoken Languages */}
                  <div>
                    <h6 className="text-base font-[600] mb-2 font-quicksand">
                      Spoken Languages
                    </h6>
                    <div className="flex flex-wrap gap-2">
                      {skills.languages.map(({ name, icon: Icon }) => (
                        <Badge
                          key={name}
                          className="flex font-quicksand font-[600] items-center gap-1 text-sm hover:scale-105 transition-all ease-in-out dark:bg-zinc-50  hover:text-background hover:bg-foreground bg-zinc-500 "
                        >
                          {Icon && <Icon />} {name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            </FadeIn>

            <FadeIn>
              <section className="flex flex-col gap-4 ">
                <h5 className="font-quicksand font-[700] text-3xl font">
                  Professional Journey
                </h5>
                <div className="relative ml-6 ">
                  {/* Timeline line */}
                  <div className="absolute left-0 top-4 bottom-0 border-l-2 dark:border-zinc-200 border-zinc-300" />
                  {experiences.map(
                    (
                      {
                        company,
                        description,
                        period,
                        technologies,
                        highlights,
                        title,
                      },
                      index
                    ) => (
                      <div
                        key={index}
                        className="relative pl-8 pb-12 last:pb-0"
                      >
                        {/* Timeline dot */}
                        <div className="absolute h-3 w-3 -translate-x-1/2 left-px top-3 rounded-full border-2 border-primary bg-background " />
                        {/* Content */}
                        <div className="space-y-3   dark:hover:bg-zinc-800 hover:bg-zinc-100 group  duration-500 delay-50 transition-all  ease-in-out rounded-xs">
                          <div className="flex items-center  gap-3">
                            <div className="flex-shrink-0 h-9 w-9 dark:bg-zinc-100 rounded-full flex items-center justify-center">
                              <Building2 className="h-5 w-5 dark:text-zinc-600" />
                            </div>
                            <span className="text-lg font-[700] font-quicksand">
                              {company}
                            </span>
                          </div>
                          <div className="hover:bg-zinc-200 dark:hover:bg-zinc-700 py-1 px-2 rounded-sm">
                            <h3 className="text-base font-[600] font-quicksand ">
                              {title}
                            </h3>
                            <div className="flex items-center gap-2 mt-1 text-sm font-[400] font-quicksand text-muted-foreground">
                              <span>{period}</span>
                            </div>
                          </div>
                          {/* <p className="text-sm sm:text-base text-muted-foreground dark:text-zinc-300 font-quicksand">
                            {description}
                          </p> */}
                          <ul className="ml-6 list-disc text-base text-zinc-800 dark:text-zinc-200 font-quicksand">
                            {highlights.map((h, i) => {
                              const parts = h.split(/(\*\*.*?\*\*)/g);

                              return (
                                <li key={i} className="pl-2">
                                  {parts.map((part, index) => {
                                    // Remove the ** markers
                                    const text = part.replace(/\*\*/g, "");

                                    // Only consider text wrapped in ** as bold
                                    if (
                                      part.startsWith("**") &&
                                      part.endsWith("**")
                                    ) {
                                      // Check if it matches any keyword
                                      const matchKeyword = keywords.find((k) =>
                                        text
                                          .toLowerCase()
                                          .includes(k.toLowerCase())
                                      );

                                      return matchKeyword ? (
                                        <Link
                                          key={index}
                                          href="/projects"
                                          className="font-[600] underline hover:bg-zinc-200 dark:hover:bg-zinc-700  inline-block transition-transform duration-200"
                                        >
                                          {text}
                                        </Link>
                                      ) : (
                                        <span
                                          key={index}
                                          className="font-[600]"
                                        >
                                          {text}
                                        </span>
                                      );
                                    } else {
                                      return text;
                                    }
                                  })}
                                </li>
                              );
                            })}
                          </ul>

                          <div className="flex flex-wrap gap-2">
                            {technologies.map((tech) => (
                              <Badge
                                key={tech}
                                variant="secondary"
                                className="rounded-full bg-zinc-300 dark:bg-zinc-700
                              hover:scale-105 duration-250 ease-in-out transition-all
                              text-zinc-800 dark:text-zinc-50 delay-50
                              "
                              >
                                {techStacks[tech.toLowerCase()] && (
                                  <Image
                                    src={techStacks[tech.toLowerCase()]}
                                    alt={tech}
                                    width={15}
                                    height={15}
                                    className="mr-1"
                                  />
                                )}

                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </section>
            </FadeIn>
            {/* <FadeIn>
              <FeaturedProject />
            </FadeIn>
            <FadeIn>
              <Testimonials />
            </FadeIn>
            <FadeIn>
              <ContactMe />
            </FadeIn> */}
          </div>
        </div>

        <ContactMeSimple />
      </main>

      <Footer />
    </div>
  );
}
