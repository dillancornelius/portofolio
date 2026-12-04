import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <Container>
        <SectionHeading n="03" title="Contact" />
        <h3 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
          Let&rsquo;s work together.
        </h3>
        <p className="mt-6 max-w-xl text-lg text-muted">
          Open to internship opportunities in data science and other related fields.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="mt-10 inline-block text-xl underline decoration-line underline-offset-8 transition-colors hover:text-accent hover:decoration-accent sm:text-2xl"
        >
          {site.email}
        </a>
        <div className="mt-8 flex gap-6 text-muted">
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-fg"
            >
              {s.label} ↗
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
