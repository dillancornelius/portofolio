import type { Project } from "@/types/projects";

export default function ProjectMeta({ project }: { project: Project }) {
  const items = [
    { label: "Role", value: project.role },
    { label: "Year", value: project.year },
    { label: "Status", value: project.status },
  ].filter((i) => i.value);

  return (
    <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6">
      {items.map((i) => (
        <div key={i.label}>
          <dt className="text-sm text-muted">{i.label}</dt>
          <dd className="mt-1 font-medium">{i.value}</dd>
        </div>
      ))}
    </dl>
  );
}
