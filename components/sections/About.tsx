import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export default function About() {
  return (
    <section id="about" className="py-24">
      <Container>
        <SectionHeading n="02" title="About" />
        <p className="max-w-3xl text-xl leading-snug tracking-tight sm:text-3xl">{site.about}</p>
        <dl className="mt-16 grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-4">
          {site.facts.map((f) => (
            <div key={f.label}>
              <dt className="text-sm text-muted">{f.label}</dt>
              <dd className="mt-2 font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}