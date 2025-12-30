"use client";
import { Press_Start_2P, Quicksand } from "next/font/google";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  // { href: "/contacts", label: "Contacts" },
];
export default function Navbar() {
  // Track scroll position state
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname(); // 👈 get current page

  // Effect to listen for scrolling and apply shadow
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 125) {
        setIsScrolled(true); // Apply shadow when scrolling
      } else {
        setIsScrolled(false); // Remove shadow when at the top
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Clean up the event listener
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  // Render the Navbar component
  return (
    <nav
      className={` text-zinc-50 w-full lg:px-24 py-4    fixed top-0 left-0 z-50 `}
    >
      <div
        className={`flex justify-between items-center  px-8 py-3 rounded-full  ${
          isScrolled
            ? "shadow-lg dark:border-zinc-50 border-zinc-900 bg-zinc-50 dark:bg-zinc-900 border-1"
            : "bg-transparent dark:border-transparent border-transparent border-1"
        } transition-all duration-250 ease-out font-pressStart2P `}
      >
        <Link
          href={"/"}
          className={`${
            pathname !== "/"
              ? "opacity-100"
              : isScrolled
              ? "opacity-100"
              : "opacity-0"
          } transition-all duration-250 ease-in-out`}
        >
          <div
            className={`text-2xl hover:scale-105 hover:delay-50 group duration-500 transition-all hover:z-55 hover:shadow-xl ease-in-out text-foreground font-bold`}
          >
            {"<FWZ"}
            <span className="text-foreground group-hover:text-[#BA31BD]  transition-all duration-500 hover:delay-150 ease-in-out">
              {"/>"}
            </span>
          </div>
        </Link>
        <ul className="  flex-row space-x-6 text-sm ml-32 flex-grow font-[var(--font-quicksand)] hidden sm:flex">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={
                  pathname === href && href !== "/"
                    ? "underline text-base transition-all duration-250 hover:delay-50 hover:scale-105 ease-in-out text-foreground font-quicksand font-[600] inline-block decoration-2 decoration-dotted decoration-[#BA31BD]" // active underline (except Home)
                    : "hover:underline text-base transition-all duration-250 text-foreground hover:delay-50 hover:scale-105 ease-in-out  font-quicksand font-[600] inline-block decoration-2 decoration-dotted decoration-[#BA31BD]"
                }
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <ul className=" flex-row lg:space-x-6 space-x-1 text-sm font-medium items-center hidden lg:flex">
          {/* <li>
            <Link
              href="/services"
              className="hover:underline text-base transition-all duration-250 hover:delay-50 hover:scale-105 ease-in-out  font-quicksand font-[600] inline-block decoration-2             
decoration-dotted text-nowrap
              decoration-[#BA31BD]
              text-foreground
              "
            >
              My Services
            </Link>
          </li> */}
          <li>
            <Link
              href="#contactMe"
              className="hover:underline font-quicksand font-[700] bg-zinc-800 dark:bg-zinc-100 text-zinc-50 dark:text-zinc-900 rounded-full text-sm px-4 py-2  transition-all hover:translate-x-2
              hover:scale-105
              hover:delay-50
               underline-offset-2 decoration-[#BA31BD] decoration-2 duration-500 ease-in-out inline-block
               hover:shadow-2xl hover:z-55 text-nowrap
              "
            >
              Let's Talk
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
