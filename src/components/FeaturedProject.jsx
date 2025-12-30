import { services } from "@/lib/services";
import React from "react";
import { Card, CardContent } from "./ui/card";
import { AppWindow } from "lucide-react";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { Quicksand } from "next/font/google";
import { Badge } from "./ui/badge";
import Image from "next/image";
import { techStacks } from "@/lib/constants";
import { useRouter } from "next/navigation";
const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"], // Include all weights you need
  variable: "--font-quicksand",
});

export default function FeaturedProject() {
  const router = useRouter();
  return (
    <section className={`${quicksand.variable}  py-8 px-6 lg:px-32`}>
      {/* <div className="text-center mb-8">
        <h3 className="text-2xl font-semibold">Featured Project</h3>
      </div> */}

      <div className="grid grid-rows-1 border-2 rounded-3xl border-zinc-900 dark:border-zinc-50 bg-zinc-900 ">
        <div className="flex flex-row items-center justify-between border-b-2 py-2 px-6 border-zinc-900 dark:border-zinc-50  ">
          <h3 className="text-3xl font-[700] font-quicksand dark:text-foreground text-background">
            Featured Projects
            <span className="text-xl font-[400] text-zinc-200 dark:text-zinc-300 font-quicksand">
              {" "}
              .exe
            </span>
          </h3>
          <Link
            className="text-xs text-zinc-200 font-medium hover:bg-zinc-50 dark:hover:bg-zinc-50
            hover:text-zinc-800 dark:hover:text-zinc-900 hover:underline transition-all rounded-full sm:px-4 sm:py-2 underline-offset-2 decoration-[#BA31BD]  decoration-2 duration-500 ease-in-out  p-2
          
            text-end sm:text-left
            hover:scale-105 hover:translate-x-2 hover:delay-100"
            href="#"
          >
            See more
          </Link>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2  sm:gap-4  sm:py-4 sm:px-6 bg-background rounded-b-3xl">
          {projects
            .filter((project) => project.featured)
            .slice(0, 2)
            .map((project, index) => {
              const slug = project.title.toLowerCase().replace(/\s+/g, "-");

              return (
                <Card
                  key={index}
                  className="bg-zinc-50 dark:bg-zinc-900 shadow-none hover:shadow-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 border-1 border-zinc-200   rounded-sm transition-all duration-500 ease-in-out group hover:scale-105  hover:z-40   hover:delay-50"
                  onClick={() => router.push(`/projects#${slug}`)}
                >
                  <CardContent className="flex flex-col sm:flex-row  sm:items-left items-center gap-6 ">
                    <div className="relative overflow-hidden aspect-square rounded-xs w-60 bg-zinc-300 dark:bg-zinc-800 md:shrink-0">
                      {project.coverImage && (
                        <Image
                          src={project.coverImage}
                          fill
                          alt={`Cover image for ${project.title}`}
                          className="object-cover object-center absolute"
                        />
                      )}
                    </div>
                    <div className="w-full md:text-left text-center ">
                      <h4 className=" text-xl font-bold">{project.title}</h4>
                      <p className="text-base font-semibold text-zinc-200">
                        {project.services.join(", ")}
                      </p>
                      <p className="text-base text-zinc-700 dark:text-zinc-300 hidden md:block mt-1">
                        {project.description}
                      </p>
                      <div className="flex w-full flex-wrap gap-2 mt-4 group-hover:gap-3 transition-all duration-500 ease-in-out ">
                        {project.stack.map((tech, techIndex) => {
                          return (
                            <Badge
                              key={techIndex}
                              className={
                                "bg-zinc-200 dark:bg-zinc-800 transition-all duration-500 ease-in-out group-hover:scale-110 group-hover:bg-zinc-300 dark:group-hover:bg-zinc-900 text-zinc-700 dark:text-zinc-300 font-quicksand font-[700] text-xs py-1 px-2 hover:scale-120"
                              }
                            >
                              {techStacks[tech.toLowerCase()] && (
                                <Image
                                  src={techStacks[tech.toLowerCase()]}
                                  alt={tech}
                                  width={15}
                                  height={15}
                                />
                              )}
                              {tech}
                            </Badge>
                          );
                        })}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
        </div>
      </div>
    </section>
  );
}
