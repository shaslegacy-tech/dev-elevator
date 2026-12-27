import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { Project } from "@/data/projects";

type ProjectCardProps = { project: Project };

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative min-h-[340px] overflow-hidden rounded-xl bg-[#07162F] shadow-[0_12px_32px_rgba(11,31,68,.12)] sm:min-h-[390px]">
      <Image
        src={project.image}
        alt={project.title}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition duration-700 group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#07162F] via-[#07162F]/35 to-transparent transition duration-300 group-hover:via-[#07162F]/25" />
      <div className="absolute left-5 top-5 sm:left-6 sm:top-6">
        <span className="inline-flex border border-[#E6B93F]/70 bg-[#0B1F44]/90 px-3 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#F3D47B] backdrop-blur-sm">
          {project.category}
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-200 sm:text-sm">
          <MapPin size={15} className="shrink-0 text-[#E6B93F]" />
          <span>{project.location}</span>
        </div>
        <div className="mt-3 flex items-end justify-between gap-4">
          <h3 className="max-w-[280px] text-xl font-extrabold leading-tight sm:text-2xl">{project.title}</h3>
          <Link
            href="/projects"
            aria-label={`View ${project.title}`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#E6B93F] bg-[#D4A017] text-[#0B1F44] transition hover:-translate-y-1 hover:bg-[#E6B93F]"
          >
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </div>
    </article>
  );
}
