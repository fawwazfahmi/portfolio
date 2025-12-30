"use client";

import React, { useRef } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { AppWindow, Layout, Plug, Smartphone } from "lucide-react";
import { services } from "@/lib/services";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Quicksand } from "next/font/google";
import { testimonials } from "@/lib/testimonials";
import Image from "next/image";
const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"], // Include all weights you need
  variable: "--font-quicksand",
});

export default function Testimonials() {
  // Store the plugin in a ref to avoid function-passing error
  const plugin = useRef(
    Autoplay({
      delay: 10000,
      stopOnInteraction: false,
    })
  );
  return (
    <section className={`${quicksand.variable}  py-8 px-2 lg:px-32 `}>
      <div className="text-center  mb-4 sm:mb-2">
        <h3 className="text-3xl font-[700] font-quicksand ">/Testimonials</h3>
      </div>
      <div className="flex justify-center  items-center">
        <Carousel
          className="max-w-full  max-h-120  "
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 5%,black 95%, transparent 100%)",
            WebkitMaskRepeat: "no-repeat",
            WebkitMaskSize: "100% 100%",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 5%,  black 95%, transparent 100%)",
            maskRepeat: "no-repeat",
            maskSize: "100% 100%",
          }}
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[plugin.current]}
          onMouseEnter={() => plugin.current && plugin.current.stop?.()}
          onMouseLeave={() => plugin.current && plugin.current.play?.()}
        >
          <CarouselContent className="mx-4 my-6 ">
            {testimonials.map((testimonial, index) => {
              return (
                <CarouselItem
                  key={index}
                  className="basis-full  sm:basis-1/2 lg:basis-1/2 "
                >
                  <div className="">
                    <Card
                      className=" flex bg-zinc-50 dark:bg-zinc-900 group hover:bg-zinc-800 dark:hover:bg-zinc-100 border-2 border-zinc-800 dark:border-zinc-50    shadow-lg hover:z-30 
                 hover:scale-102  transition-all hover:delay-50 duration-500 ease-in-out origin-center "
                    >
                      <CardContent className="flex flex-row sm:flex-col justify-center gap-4 ">
                        <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start text-center  sm:text-left">
                          <div className="relative w-20 h-20 bg-zinc-300 rounded-full shrink-0 overflow-hidden">
                            <Image
                              alt="replacement avatar"
                              src="/char.png"
                              fill
                              className="object-center object-contain"
                            />
                          </div>
                          <div className="flex flex-col">
                            <p
                              className="text-base text-zinc-700 dark:text-zinc-300 dark:group-hover:text-zinc-700 
                            group-hover:text-zinc-300 transition duration-500 ease-in-out"
                            >
                              "{testimonial.description}"
                            </p>
                            <span
                              className="text-base font-semibold mt-2 
                              group-hover:text-zinc-50 
                              dark:group-hover:text-zinc-900 transition duration-500 ease-in-out
                          
                          "
                            >
                              {testimonial.name}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
