import Link from "next/link";
import { Container } from "./Container";
import { Logo } from "@/components/ui/Logo";
import { ContactInfoBlock } from "@/components/blocks/ContactInfoBlock";

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-subtle">
      <Container className="py-9">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-[1.3fr_0.8fr_0.8fr_1.3fr]">
          <div className="col-span-2 md:col-span-1">
            <Logo variant="horizontal" className="h-9" />
            <p className="mt-3 text-xs sm:text-sm text-ink-2 whitespace-nowrap">Technology That Improves Operations.</p>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.065em] text-ink-3">Company</p>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/about" className="font-medium text-ink-2 hover:text-ink">About</Link></li>
              <li><Link href="/contact" className="font-medium text-ink-2 hover:text-ink">Contact</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.065em] text-ink-3">Work</p>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/services" className="font-medium text-ink-2 hover:text-ink">Services</Link></li>
              <li><Link href="/industries" className="font-medium text-ink-2 hover:text-ink">Industries</Link></li>
              <li><Link href="/solutions" className="font-medium text-ink-2 hover:text-ink">Examples</Link></li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.065em] text-ink-3">Contact</p>
            <ContactInfoBlock compact />
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 font-mono text-xs text-ink-3">
          <span className="flex items-center gap-3">
            <span>© {new Date().getFullYear()} Andreas Technology Group</span>
            <Link href="/privacy" className="hover:text-ink transition-colors">
              Privacy
            </Link>
          </span>
          {/* No email here — with a single published address it would repeat
              the Contact column directly above. */}
          <span>Northern California · remote available</span>
        </div>
      </Container>
    </footer>
  );
}
