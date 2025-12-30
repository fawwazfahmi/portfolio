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
import { AppWindow } from "lucide-react";
import Image from "next/image";
import AutoScroll from "embla-carousel-auto-scroll";

export default function CompanyCarousel() {
  const plugin = useRef(
    AutoScroll({
      delay: 10000,
      stopOnInteraction: false,
      speed: 1.25,
    })
  );
  return (
    <section className="py-8 flex items-center justify-center ">
      <Carousel
        className="max-w-full  max-h-200   "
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
          watchDrag: false,
        }}
        plugins={[plugin.current]}
      >
        <CarouselContent className="">
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem
              key={index}
              className="w-full sm:basis-1/2 lg:basis-1/3  px-16 "
            >
              <div className=" ">
                <Card
                  className="flex group transition duration-500 ease-in-out
                     hover:scale-115 bg-transparent shadow-none border-0 "
                >
                  <CardContent className="flex flex-row justify-center gap-4 ">
                    <Image
                      alt="Company Logo"
                      src={"/logo/youmi_logo.png"}
                      width={100}
                      height={100}
                    />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
