export default function SectionHeading({ n, title }: { n: string; title: string }) {
  return (
    <h2 className="mb-12 text-sm text-muted">
      <span className="font-mono text-accent">{n}</span>
      <span className="ml-3">{title}</span>
    </h2>
  );
}
