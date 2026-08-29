import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight, MapPin } from "lucide-react";

import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <article className="group relative h-[380px] overflow-hidden rounded-lg">
      {/* Project Image */}
      <Image
        src={project.image}
        alt={project.title}
        fill
        className="object-cover transition duration-700 group-hover:scale-110"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary-blue via-primary-blue/40 to-transparent" />

      {/* Category */}
      <div className="absolute left-6 top-6">
        <span className="bg-primary-red px-4 py-2 text-xs font-bold uppercase tracking-wider text-white">
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-7 text-white">
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <MapPin size={16} />

          <span>{project.location}</span>
        </div>

        <div className="mt-4 flex items-end justify-between gap-4">
          <h3 className="max-w-[280px] text-2xl font-bold leading-tight">
            {project.title}
          </h3>

          <Link
            href="/projects"
            aria-label={`View ${project.title}`}
            className="flex h-12 w-12 shrink-0 items-center justify-center bg-primary-red transition duration-300 hover:scale-105 hover:bg-red-700"
          >
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </div>
    </article>
  );
}