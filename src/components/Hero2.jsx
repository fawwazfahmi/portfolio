import React, { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Quicksand } from "next/font/google";
import Image from "next/image";
import { useRouter } from "next/navigation";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"], // Include all weights you need
  variable: "--font-quicksand",
});

export default function Hero2() {
  const router = useRouter();

  const [pos, setPos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e) => {
      setPos({
        x: e.clientX + window.scrollX,
        y: e.clientY + window.scrollY,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);
  return (
    <section
      className={` ${quicksand.variable} snap-start screen-line-after  `}
    >
      <div className="grid grid-rows-[1fr_auto_auto_auto_1fr] h-full ">
        {/* row 1 (top empty grid) */}
        <div className="grid grid-cols-[32px_minmax(0,1fr)_32px] sm:grid-cols-[128px_minmax(0,1fr)_128px] w-full h-24 border-x border-edge">
          <div className=""></div>
          <div className=""></div>
          <div className=""></div>
        </div>

        {/* row 2 (title) */}
        <div className="grid grid-cols-[32px_minmax(0,1fr)_32px] sm:grid-cols-[128px_minmax(0,1fr)_128px] w-full border-t">
          <div className=""></div>
          <div className="">
            <h1 className="text-5xl font-quicksand font-[700]">
              Code that works and show results
            </h1>
          </div>
          <div className=""></div>
        </div>

        {/* row 3 (subtitle) */}
        <div className="grid grid-cols-[32px_minmax(0,1fr)_32px] sm:grid-cols-[128px_minmax(0,1fr)_128px] w-full">
          <div className=""></div>
          <div className="">
            <h5 className="text-zinc-700 dark:text-zinc-200 text-2xl mt-4 font-quicksand font-[600]">
              Web & mobile developer helping businesses and individuals go from
              idea to launch
            </h5>
          </div>
          <div className=""></div>
        </div>

        {/* row 4 (buttons) */}
        <div className="grid grid-cols-[32px_minmax(0,1fr)_32px] sm:grid-cols-[128px_minmax(0,1fr)_128px] w-full">
          <div className=""></div>
          <div className="">
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Button
                onClick={() => router.push("/projects")}
                className=" rounded-sm text-xl border-2 px-6 py-5 hover:bg-[#BA31BD] hover:border-[#BA31BD] transition-all hover:delay-50 decoration-[#BA31BD] decoration-2 duration-300 underline-offset-5 ease-out underline hover:text-white hover:decoration-zinc-900 hover:scale-110 hover:translate-x-8 hover:translate-y-2 hover:z-30 hover:shadow-xl shadow-lg font-quicksand font-[700]
dark:border-zinc-50 dark:hover:border-[#BA31BD]  border-zinc-900
cursor-pointer
bg-zinc-900 dark:bg-zinc-50 dark:hover:bg-[#BA31BD]
"
              >
                See my work
              </Button>
              <Button
                onClick={() => router.push("/projects")}
                className="border-zinc-900  dark:border-zinc-50 
bg-zinc-50            dark:bg-zinc-50
text-xl px-6 py-5 rounded-sm border-2 
hover:text-zinc-50
hover:bg-zinc-900
dark:hover:text-zinc-900 
transition-all hover:delay-150 duration-300 ease-in-out overflow-hidden hover:scale-105 font-quicksand font-[700] cursor-pointer text-zinc-900"
              >
                <span
                  className="relative inline-block
after:content-[''] after:absolute after:left-0 after:bottom-0
after:h-[2px] after:w-0 after:bg-[#BA31BD]
after:transition-all after:duration-500 after:ease-in-out
hover:after:w-full
after:delay-100 "
                >
                  Let's work together
                </span>
              </Button>
            </div>
          </div>
          <div className=""></div>
        </div>

        {/* row 5 (bottom empty grid) */}
        <div className="grid grid-cols-[32px_minmax(0,1fr)_32px] sm:grid-cols-[128px_minmax(0,1fr)_128px] w-full h-24">
          <div className=""></div>
          <div className=""></div>
          <div className=""></div>
        </div>
      </div>
    </section>
  );
}
