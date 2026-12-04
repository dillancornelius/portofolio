import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import ProjectMeta from "@/components/projects/ProjectMeta";
import ProjectLinks from "@/components/projects/ProjectLinks";
import ProjectNav from "@/components/projects/ProjectNav";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="grid gap-3 md:grid-cols-[10rem_1fr]">
      <h2 className="text-sm text-muted">{label}</h2>
      <div>{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="pb-24 pt-16">
      <Container>
        <p className="text-sm text-accent">{project.type}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
          {project.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">{project.summary}</p>

        <ProjectMeta project={project} />
        <ProjectLinks links={project.links} />

        <div className="mt-20 space-y-14">
          <Block label="Overview">
            <p className="max-w-2xl text-lg leading-relaxed">{project.overview}</p>
          </Block>

          {project.decisions && (
            <Block label="Decisions">
              <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
                {project.decisions.map((d) => (
                  <p key={d}>{d}</p>
                ))}
              </div>
            </Block>
          )}

          <Block label="Tech stack">
            <dl className="space-y-3">
              {project.stack.map((g) => (
                <div key={g.group} className="flex gap-6">
                  <dt className="w-36 shrink-0 text-muted">{g.group}</dt>
                  <dd>{g.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Block>

          {project.learnings && (
            <Block label="Learnings">
              <p className="max-w-2xl text-lg leading-relaxed">{project.learnings}</p>
            </Block>
          )}
        </div>

        <ProjectNav next={next} />
      </Container>
    </main>
  );
}
