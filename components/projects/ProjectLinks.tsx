import type { Project } from "@/types/projects";

export default function ProjectLinks({ links }: { links: Project["links"] }) {
  if (links.length === 0) return null;
  return (
    <div className="mt-10 flex flex-wrap gap-3">
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
        >
          {l.label} ↗
        </a>
      ))}
    </div>
  );
}
