"use client";
import { services } from "@/lib/services";
import React, { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { AppWindow, Copy, Mail, Paperclip } from "lucide-react";
import Link from "next/link";
import { projects, techStacks } from "@/lib/projects";
import { Quicksand } from "next/font/google";
import { Badge } from "./ui/badge";
import Image from "next/image";
import { Button } from "./ui/button";
import { toast } from "sonner";
const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"], // Include all weights you need
  variable: "--font-quicksand",
});

export default function ContactMe() {
  const [copied, setCopied] = useState(false);
  const email = "fwzfhmy@gmail.com";

  const handleCopy = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    toast.success("Email copied to clipboard!");

    setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
  };

  return (
    <section
      id="contactMe"
      className={`${quicksand.variable} scroll-mt-32  py-8 px-6 lg:px-32`}
    >
      <div className="flex justify-center">
        {/* phone body (outer border) */}
        <div className="border-2 dark:border-zinc-200   border-zinc-800 rounded-[3rem] p-4 sm:p-5 hover:scale-105 transition-all duration-500 ease-in-out delay-50">
          {/* phone screen (inner border) */}

          <div className="border-2 border-zinc-800 dark:border-zinc-200 rounded-[2rem]  p-8 sm:py-12 w-[320px] sm:w-[400px] text-center">
            <h3 className="font-quicksand font-[700] text-3xl">
              Let’s connect!
            </h3>
            <p className="text-lg font-[400] font-quicksand mt-4">
              Got a question, a project idea, or just wanna say hi? Hit me up by
              email or check out my resume for more ways to reach me.
            </p>

            <div className="flex justify-center gap-3 mt-36 ">
              <Link
                href=""
                onClick={(e) => {
                  e.preventDefault();
                  handleCopy();
                }}
                className={`flex items-center ${
                  copied
                    ? "bg-zinc-600 dark:bg-zinc-300"
                    : "bg-zinc-900 dark:bg-zinc-100"
                } ${
                  copied
                    ? "text-zinc-200 dark:text-zinc-800"
                    : "dark:text-zinc-900 text-zinc-50 "
                }  rounded-full px-4 py-2 hover:scale-105 transition-all font-quicksand font-[700] text-base duration-500 ease-in-out
                hover:underline
                decoration-2
                underline-offset-2
                decoration-[#BA31BD]
                `}
              >
                {copied ? (
                  <Copy className="w-4 h-4 mr-2" />
                ) : (
                  <Mail className="w-4 h-4 mr-2" />
                )}{" "}
                {copied ? "Email copied" : "Email"}
              </Link>
              <Link
                href="/Resume Fawwaz Fahmi - latest August 2023.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex  items-center bg-zinc-900 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900 rounded-full px-4 py-2  hover:scale-105  font-quicksand font-[700] text-base transition-all duration-500 ease-in-out hover:underline
                decoration-2
                underline-offset-2
                decoration-[#BA31BD]"
              >
                <Paperclip className=" w-4 h-4 mr-2" /> Resume
              </Link>
            </div>
          </div>
          <div className="flex justify-center mt-4">
            <div className=" w-14 h-14 rounded-full  bg-zinc-800 dark:bg-zinc-200"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
