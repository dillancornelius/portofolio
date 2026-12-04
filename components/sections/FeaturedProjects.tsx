import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectRow from "@/components/projects/ProjectRow";
import { projects } from "@/data/projects";

export default function FeaturedProjects() {
  return (
    <section id="work" className="py-24">
      <Container>
        <SectionHeading n="01" title="Work" />
        <div className="border-b border-line">
          {projects.slice(0, 4).map((p) => (
            <ProjectRow key={p.slug} project={p} />
          ))}
        </div>
        <Link
          href="/projects"
          className="group mt-10 inline-flex items-center gap-2 text-muted transition-colors hover:text-fg"
        >
          View all projects
          <span aria-hidden className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
      </Container>
    </section>
  );
}
