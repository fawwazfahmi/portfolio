import React, { useState } from "react";
import FadeIn from "./FadeIn";
import { Separator } from "./ui/separator";
import Link from "next/link";
import { Copy, Linkedin, Mail, Paperclip } from "lucide-react";
import { email as em } from "@/lib/constants";

export default function ContactMeSimple() {
  const [copied, setCopied] = useState(false);
  const email = em;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    toast.success("Email copied to clipboard!");

    setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
  };
  return (
    <FadeIn>
      <div id="contactMe" className="scroll-mt-32 px-2 lg:px-32  py-16  ">
        <Separator />
        <div className="flex flex-col max-w-2xl mt-8 items-left mx-auto ">
          <h4 className="items-center justify-center font-quicksand font-[700] text-3xl">
            Let’s Connect
          </h4>
          <p className="mt-4 font-quicksand font-[400] text-xl">
            I’m always open to new opportunities, collaborations, and
            conversations. Whether it’s about building a project, sharing ideas,
            or just chatting about tech, feel free to reach out!
          </p>

          <div className="flex flex-row flex-wrap justify-center items-center gap-4 p-6">
            <Link
              href=""
              onClick={(e) => {
                e.preventDefault();
                handleCopy();
              }}
              className={`flex ${
                copied
                  ? "bg-zinc-600 dark:bg-zinc-300"
                  : "bg-zinc-900 dark:bg-zinc-100"
              } ${
                copied
                  ? "text-zinc-200 dark:text-zinc-800"
                  : "dark:text-zinc-900 text-zinc-50 "
              } items-center  rounded-lg px-4 py-2  font-quicksand text-sm font-[600]
          hover:scale-105  transition-all duration-500 ease-in-out hover:underline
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
              className="flex items-center bg-zinc-900 dark:bg-zinc-100  dark:text-zinc-900 text-zinc-50 rounded-lg px-4 py-2  font-quicksand text-sm font-[600]
          hover:scale-105  transition-all duration-500 ease-in-out hover:underline
          decoration-2
          underline-offset-2
          decoration-[#BA31BD]
          "
            >
              <Paperclip className=" mr-2 w-4 h-4 " />
              Resume
            </Link>
            <Link
              href="#"
              className="flex items-center bg-zinc-900 dark:bg-zinc-100  dark:text-zinc-900 text-zinc-50  rounded-lg px-4 py-2  font-quicksand text-sm font-[600]
          hover:scale-105  transition-all duration-500 ease-in-out hover:underline
          decoration-2
          underline-offset-2
          decoration-[#BA31BD]
          "
            >
              <Linkedin className=" mr-2 w-4 h-4 " />
              LinkedIn
            </Link>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}
