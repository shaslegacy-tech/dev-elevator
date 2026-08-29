import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { featuredProjects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectsSection() {
  return (
    <section className="bg-white py-16 md:py-20 lg:py-24">
      <div className="container-custom mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-12 bg-primary-red" />

              <p className="section-eyebrow text-primary-red">
                Our Projects
              </p>
            </div>

            <h2 className="mt-6 text-3xl font-bold sm:text-4xl md:text-5xl leading-tight text-primary-blue">
              Featured Work &
              <br />

              <span className="text-slate-800">
                Recent Installations.
              </span>
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Explore a selection of elevator solutions delivered for
              residential, commercial, healthcare and industrial
              environments.
            </p>
          </div>

          {/* View All */}
          <Link
            href="/projects"
            className="inline-flex items-center gap-3 self-start font-bold text-primary-red transition hover:gap-4 lg:self-auto"
          >
            View All Projects

            <ArrowRight size={20} />
          </Link>
        </div>

        {/* Project Grid */}
        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
            />
          ))}
        </div>
      </div>
    </section>
  );
}