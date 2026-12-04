import Link from "next/link";
import type { Project } from "@/types/projects";

export default function ProjectNav({ next }: { next: Project }) {
  return (
    <nav className="mt-24 flex items-center justify-between border-t border-line pt-8">
      <Link href="/projects" className="text-muted transition-colors hover:text-fg">
        <span aria-hidden>←</span> All projects
      </Link>
      <Link href={`/projects/${next.slug}`} className="group text-right">
        <span className="block text-sm text-muted">Next project</span>
        <span className="text-xl font-medium transition-colors group-hover:text-accent">
          {next.title}
        </span>
      </Link>
    </nav>
  );
}
