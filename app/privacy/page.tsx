import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What Andreas Technology Group collects through this website, why, and how it's handled.",
  alternates: { canonical: "/privacy" },
};

// Plain-language description of what this site actually does. Keep it accurate
// to the implementation — if the contact form, analytics, or hosting changes,
// this page changes with it.
export default function PrivacyPage() {
  return (
    <Section className="border-b-0" topPadding="tight">
      <div className="max-w-2xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.08em] text-accent-ink">Privacy</p>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.1] text-ink">
          What we collect, and why.
        </h1>
        <p className="mt-6 text-xl text-ink-2 leading-relaxed">
          Short version: the only information we collect is what you type into the contact form, and
          we use it to reply to you. We don&rsquo;t sell it, share it, or add you to a mailing list.
        </p>
        <p className="mt-4 text-sm text-ink-3">Last updated: August 2026</p>

        <div className="mt-14 space-y-12">
          <section>
            <h2 className="text-xl font-semibold text-ink mb-3">The contact form</h2>
            <p className="text-base text-ink-2 leading-relaxed">
              When you submit the form on our contact page, we collect your name, work email,
              company, industry, what you need help with, and your message. That information is sent
              directly to {site.email} so we can respond.
            </p>
            <p className="mt-3 text-base text-ink-2 leading-relaxed">
              We use a third-party email service (Resend) to deliver those messages. Your submission
              passes through their systems in order to reach our inbox. This website does not store
              form submissions in a database — the email is the record.
            </p>
            <p className="mt-3 text-base text-ink-2 leading-relaxed">
              To limit automated spam, the server briefly notes the IP address a submission came from
              so it can rate-limit repeated attempts. That record is held in memory only, is not
              written to disk, and is not tied to the contents of your message.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-ink mb-3">Cookies and tracking</h2>
            <p className="text-base text-ink-2 leading-relaxed">
              This site does not set cookies, and it does not use advertising or cross-site tracking
              of any kind. If we add analytics, we will use a privacy-focused, cookieless service
              that reports aggregate traffic — which pages get visited, roughly where visitors come
              from — without building a profile of you or following you across other websites.
            </p>
            <p className="mt-3 text-base text-ink-2 leading-relaxed">
              Fonts are served from this site rather than a third-party font service, so viewing
              these pages doesn&rsquo;t send a request to an outside provider.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-ink mb-3">Server logs</h2>
            <p className="text-base text-ink-2 leading-relaxed">
              Like any website, the service hosting this site keeps standard request logs, which can
              include IP addresses, browser type, and which pages were requested. Those logs are kept
              by the hosting provider for routine operational and security purposes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-ink mb-3">How long we keep things</h2>
            <p className="text-base text-ink-2 leading-relaxed">
              Messages you send us stay in our email the same way any business correspondence does.
              If you&rsquo;d like us to delete an inquiry you sent, email {site.email} and we
              will remove it.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-ink mb-3">Questions</h2>
            <p className="text-base text-ink-2 leading-relaxed">
              Email{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-accent-ink underline decoration-border-strong decoration-1 underline-offset-4 hover:decoration-accent"
              >
                {site.email}
              </a>{" "}
              and we&rsquo;ll answer directly.
            </p>
          </section>
        </div>
      </div>
    </Section>
  );
}
