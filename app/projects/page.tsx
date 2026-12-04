import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import ProjectRow from "@/components/projects/ProjectRow";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <main className="pb-24 pt-16">
      <Container>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Projects</h1>
        <p className="mt-4 max-w-xl text-muted">
          A collection of web, mobile and database work.
        </p>
        <div className="mt-14 border-b border-line">
          {projects.map((p) => (
            <ProjectRow key={p.slug} project={p} />
          ))}
        </div>
      </Container>
    </main>
  );
}
