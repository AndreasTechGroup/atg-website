import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/blocks/ContactForm";
import { ContactInfoBlock } from "@/components/blocks/ContactInfoBlock";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Schedule a discovery call or send Andreas Technology Group a message about an operational problem you're trying to solve.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Section className="border-b-0" topPadding="tight">
      <div className="max-w-2xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.08em] text-accent-ink">Contact</p>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-ink">
          Let&rsquo;s talk about your operation.
        </h1>
        <p className="mt-6 text-xl text-ink-2 leading-relaxed">
          Tell us what&rsquo;s slowing your operation down, or schedule a discovery call directly.
          Either way, we&rsquo;ll respond promptly.
        </p>
        <p className="mt-3 text-sm text-ink-3">We typically respond within one business day.</p>
      </div>

      <div className="mt-14 grid grid-cols-1 lg:grid-cols-[65fr_35fr] gap-12 lg:gap-16">
        <ContactForm />

        <div className="space-y-10">
          <div className="rounded-sm bg-bg-subtle p-8 sm:p-9">
            <p className="text-lg font-semibold text-ink">Prefer to talk first?</p>
            <p className="mt-2.5 text-sm text-ink-2 leading-relaxed">
              Schedule a discovery call and we&rsquo;ll walk through your operation together.
            </p>
            <div className="mt-6">
              <Button href="mailto:contact@andreastechgroup.com?subject=Discovery%20Call%20Request">
                Schedule a Discovery Call
              </Button>
            </div>
          </div>

          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.08em] text-ink-3">Email</p>
            <ContactInfoBlock />
          </div>

          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.08em] text-ink-3">Based in</p>
            <p className="text-sm text-ink-2">
              Northern California — currently our initial service area, with remote work
              available as the right fit.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
