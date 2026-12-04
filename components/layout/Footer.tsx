import Container from "@/components/ui/Container";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="py-10">
      <Container className="text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
      </Container>
    </footer>
  );
}
