import Link from "next/link";
import Container from "@/components/ui/Container";
import { site } from "@/data/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="font-medium tracking-tight">
          {site.name}
        </Link>
        <nav className="flex gap-6 text-sm text-muted">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-fg">
              {item.label}
            </Link>
          ))}
        </nav>
      </Container>
    </header>
  );
}
