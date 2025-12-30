import React, { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Quicksand } from "next/font/google";
import Image from "next/image";
import { useRouter } from "next/navigation";
import FadeIn from "./FadeIn";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"], // Include all weights you need
  variable: "--font-quicksand",
});

export default function Hero() {
  const router = useRouter();
  // Track scroll position state
  const [isScrolled, setIsScrolled] = useState(false);

  // Effect to listen for scrolling and apply shadow
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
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
  return (
    <section
      className={`min-h-screen ${quicksand.variable} snap-start flex flex-row `}
    >
      <div className=" max-w-32 border border-l-0 sm:flex-1">
        <div className="flex flex-col h-full ">
          <div className="flex flex-col flex-1  ">
            <div className=" max-h-24 pattern-bg border-b flex-1 "></div>
            <div className="  flex-grow flex-1 hover:bg-zinc-200 dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out "></div>
          </div>

          <div className="border-t border-b  flex flex-col flex-1">
            <div className="max-h-12.25 flex-1 border-b hover:bg-zinc-200 dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out "></div>
            <div className="max-h-4  flex-1  border-b hover:bg-zinc-200  dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out "></div>
            <div className="max-h-8.25 flex-1 border-b hover:bg-zinc-200 dark:hover:bg-zinc-800  duration-250 transition-colors ease-in-out "></div>
            <div className="max-h-8 flex-1  border-b hover:bg-zinc-200  dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out "></div>
            <div className="max-h-11.25 flex-1  border-b hover:bg-zinc-200 dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out "></div>
            <div className="flex-grow flex-1  hover:bg-zinc-200 dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out "></div>
          </div>

          <div className="flex flex-col flex-1  ">
            <div className=" flex-grow border-b flex-1 hover:bg-zinc-200 dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out "></div>
            <div className="pattern-bg max-h-8  flex-1 "></div>
          </div>
        </div>
      </div>
      <div className=" flex-grow  border-t border-b flex-1">
        <div className="flex flex-col h-full ">
          <div className="flex flex-col flex-1  ">
            <div className=" max-h-24 pattern-bg border-b flex-1"></div>
            <div className="  flex-grow flex-1 hover:bg-zinc-200 dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out  dotted-pattern-bg flex items-center justify-center">
              <h1
                className={`text-center text-5xl sm:text-6xl font-bold font-pressStart2P ${
                  isScrolled ? "opacity-0" : "opacity-100"
                } transition-all duration-500 ease-in-out`}
              >
                {"<FWZ />"}
              </h1>
            </div>
          </div>

          <div className="flex flex-col border-t border-b flex-1">
            <FadeIn>
              <h1 className=" text-5xl  font-quicksand font-[700] border-b hover:bg-zinc-200 dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out px-8 sm:px-0 ">
                Code that works and show results
              </h1>
            </FadeIn>

            <div
              className="max-h-4  flex-1  border-b   hover:bg-zinc-200 dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out   
   "
            ></div>
            <FadeIn>
              <h5
                className="text-zinc-700
          dark:text-zinc-200
             text-2xl   font-quicksand font-[600] border-b hover:bg-zinc-200 dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out  px-8 sm:px-0"
              >
                Web & mobile developer helping businesses and individuals go
                from idea to launch
              </h5>
            </FadeIn>

            <div className="max-h-8  flex-1  border-b hover:bg-zinc-200 dark:hover:bg-zinc-800  duration-250 transition-colors ease-in-out"></div>
            <div className="flex flex-col sm:flex-row gap-4   border-b hover:bg-zinc-200 dark:hover:bg-zinc-800  duration-250 transition-colors ease-in-out items-center md:items-start">
              <FadeIn>
                <Button
                  onClick={() => router.push("/projects")}
                  className="relative z-10 hover:z-30 rounded-sm text-xl border-2 px-6 py-5 hover:bg-[#BA31BD] hover:border-[#BA31BD] transition-all hover:delay-50 decoration-[#BA31BD] decoration-2 duration-300 underline-offset-5 ease-out underline hover:text-white hover:decoration-zinc-900 hover:scale-105 sm:hover:translate-x-2 hover:-translate-y-2  hover:shadow-xl shadow-lg font-quicksand font-[700]
          dark:border-zinc-50 dark:hover:border-[#BA31BD]  border-zinc-900
cursor-pointer
          bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-[#BA31BD]
          "
                >
                  See my work
                </Button>
              </FadeIn>
              <FadeIn>
                <Button
                  onClick={() => router.push("/projects")}
                  className="relative z-0 hover:z-20  border-zinc-900  dark:border-zinc-50 
bg-zinc-50            dark:bg-zinc-900
dark:text-zinc-50
            text-xl px-6 py-5 rounded-sm border-2 
           hover:text-zinc-50
           hover:bg-zinc-900 group
        
             transition-all hover:delay-150 duration-300 ease-in-out overflow-hidden hover:scale-105 font-quicksand font-[700] cursor-pointer text-zinc-900"
                >
                  <span
                    className="relative inline-block
               after:content-[''] after:absolute after:left-0 after:bottom-0
               after:h-[2px] after:w-0 after:bg-[#BA31BD]
               after:transition-all after:duration-500 after:ease-in-out
               group-hover:after:w-full
               after:delay-100 "
                  >
                    Let's work together
                  </span>
                </Button>
              </FadeIn>
            </div>
            <div className="flex-grow  hover:bg-zinc-200 dark:hover:bg-zinc-800  duration-250 transition-colors ease-in-out "></div>
          </div>
          <div className="flex flex-col flex-1  ">
            <div className=" flex-grow border-b flex-1 hover:bg-zinc-200 dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out"></div>
            <div className="pattern-bg max-h-8  flex-1 "></div>
          </div>
        </div>
      </div>

      <div className=" max-w-32  border border-r-0  sm:flex-1 ">
        <div className="flex flex-col h-full">
          <div className="flex flex-col flex-1  ">
            <div className=" max-h-24 pattern-bg border-b flex-1"></div>
            <div className="  flex-grow flex-1 hover:bg-zinc-200 dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out "></div>
          </div>
          <div className="border-t border-b  flex flex-col flex-1">
            <div className="max-h-12.25 flex-1 border-b hover:bg-zinc-200 dark:hover:bg-zinc-800  duration-250 transition-colors ease-in-out"></div>
            <div className="max-h-4  flex-1  border-b hover:bg-zinc-200  dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out"></div>
            <div className="max-h-8.25 flex-1 border-b hover:bg-zinc-200  dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out"></div>
            <div className="max-h-8 flex-1  border-b hover:bg-zinc-200 dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out"></div>
            <div className="max-h-11.25 flex-1  border-b hover:bg-zinc-200 dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out"></div>
            <div className="flex-grow flex-1  hover:bg-zinc-200 dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out"></div>
          </div>

          <div className="flex flex-col flex-1  ">
            <div className=" flex-grow border-b flex-1 hover:bg-zinc-200 dark:hover:bg-zinc-800 duration-250 transition-colors ease-in-out"></div>
            <div className="pattern-bg max-h-8  flex-1 "></div>
          </div>
        </div>
      </div>
    </section>
  );
}
