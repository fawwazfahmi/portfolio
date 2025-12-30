import React from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { AppWindow, Layout, Plug, Smartphone } from "lucide-react";
import { services } from "@/lib/services";
import { Quicksand } from "next/font/google";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"], // Include all weights you need
  variable: "--font-quicksand",
});

export default function Services() {
  return (
    <section
      className={`${quicksand.variable} snap-start   py-8 px-6 lg:px-32`}
    >
      <div className="text-center mb-8">
        <h3 className="text-3xl font-quicksand font-[700]">/Services</h3>
      </div>

      {/* Cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 ">
        {/* Card 1 */}
        {services.map((service, index) => {
          const Icon = service.icon;
          return (
            <Card
              key={index}
              className="
              bg-zinc-800
               dark:bg-zinc-800 border-0  px-8 transition-all duration-500 ease-in-out group hover:scale-105  hover:z-30  dark:hover:bg-zinc-700 hover:delay-50 shadow-sm  bg-gradient-to-br 
  from-zinc-100 to-zinc-300
  dark:from-zinc-800 dark:to-zinc-700
  "
            >
              <CardContent className="flex flex-row items-start gap-8 p-6 ">
                <Icon className="shrink-0 w-12 h-12 " />
                <div className="w-full ">
                  <h4 className=" text-lg font-bold">{service.title}</h4>
                  <p className="text-base text-zinc-700 dark:text-zinc-300">
                    {service.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
