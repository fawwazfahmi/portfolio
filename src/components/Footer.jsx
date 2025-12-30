"use client";
import React, { useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import {
  AppWindow,
  DribbbleIcon,
  GithubIcon,
  Globe,
  Linkedin,
  TwitchIcon,
  TwitterIcon,
} from "lucide-react";
import Image from "next/image";
import AutoScroll from "embla-carousel-auto-scroll";
import Link from "next/link";
import { Separator } from "./ui/separator";
import { SiGithub, SiInstagram } from "@icons-pack/react-simple-icons";
import { Press_Start_2P, Quicksand } from "next/font/google";

// Define the font options for Press Start 2P
const pressStart2P = Press_Start_2P({
  subsets: ["latin"], // Define the character set
  weight: "400", // You can choose the specific weights if necessary
});

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"], // Include all weights you need
  variable: "--font-quicksand",
});

export default function Footer() {
  const plugin = useRef(
    AutoScroll({
      delay: 10000,
      stopOnInteraction: false,
      speed: 1.25,
    })
  );

  const footerLinks = [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Projects", href: "/projects" },
    // { title: "Contacts", href: "/contact" },
    // { title: "Services", href: "/services" },
    // { title: "Privacy", href: "#" },
  ];
  return (
    <footer
      className={`${quicksand.variable} ${pressStart2P.variable} flex flex-col bg-zinc-200 dark:bg-zinc-200`}
    >
      <div className="grow bg-muted" />
      <footer>
        <div className="max-w-screen-xl mx-auto">
          <div className="py-12 flex flex-col justify-start items-center">
            {/* Logo */}
            <div
              className={`${pressStart2P.className} text-2xl text-zinc-950 font-bold`}
            >
              {"<FWZ/>"}
            </div>
            <ul className="mt-6 flex items-center gap-4 flex-wrap">
              {footerLinks.map(({ title, href }) => (
                <li key={title}>
                  <Link
                    href={href}
                    // className="

                    // // text-muted-foreground hover:text-foreground font-medium
                    // "
                    className=" text-zinc-600
                    font-quicksand font-[600] text-sm
                    hover:underline
                    underline-offset-2
                 decoration-dotted
                    duration-500
                    delay-50
                                    hover:inline-block
                    transition-all
decoration-[#BA31BD]
                    decoration-2
                    
                    "
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Separator className={"bg-zinc-400"} />
          <div className="py-8 grid grid-cols-1 sm:grid-cols-3 items-center px-6 xl:px-0 font-quicksand gap-y-5">
            {/* Left */}
            <span className="text-zinc-600 font-[400] text-sm sm:justify-self-start text-center sm:text-left">
              &copy; {new Date().getFullYear()}
              <Link href="/" target="_blank">
                {" "}
                Fawwaz Fahmi
              </Link>
              . All rights reserved.
            </span>

            {/* Middle */}
            <p className="text-center text-zinc-600 font-[400] text-sm">
              Inspired by ui.shadcn.com & tailwindcss.com
            </p>

            {/* Right */}
            <div className="flex justify-center sm:justify-end gap-5 text-zinc-600">
              <Link href="https://www.linkedin.com/in/fwzfhmy/" target="_blank">
                <Linkedin className="h-5 w-5 hover:scale-110 transition-all duration-300 ease-in-out delay-50 hover:text-[#BA31BD]" />
              </Link>
              <Link href="https://github.com/fawwazfahmi" target="_blank">
                <SiGithub className="h-5 w-5 hover:scale-110 transition-all duration-300 ease-in-out delay-50 hover:text-[#BA31BD]" />
              </Link>
              <Link href="https://www.fawwaz.fun/" target="_blank">
                <Globe className="h-5 w-5 hover:scale-110 transition-all duration-300 ease-in-out delay-50 hover:text-[#BA31BD]" />
              </Link>
              <Link href="https://www.instagram.com/wxziee/" target="_blank">
                <SiInstagram className="h-5 w-5 hover:scale-110 transition-all duration-300 ease-in-out delay-50 hover:text-[#BA31BD]" />
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </footer>
  );
}
