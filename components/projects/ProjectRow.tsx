import Link from "next/link";
import type { Project } from "@/types/projects";

export default function ProjectRow({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-t border-line py-7"
    >
      <div>
        <h3 className="text-2xl font-medium tracking-tight transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-2 max-w-xl text-muted">{project.summary}</p>
      </div>
      <div className="text-right text-sm text-muted">
        <p>{project.type}</p>
        <p className="font-mono">{project.year}</p>
      </div>
    </Link>
  );
}
