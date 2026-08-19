"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "./Container";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

const links = [
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/95 backdrop-blur">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link href="/" className="flex items-center" aria-label="Andreas Technology Group — Home">
          <span className="hidden sm:inline-block">
            <Logo variant="horizontal" className="h-9 sm:h-10" />
          </span>
          <span className="sm:hidden">
            <Logo variant="mark" className="h-9" />
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-2 hover:text-ink transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href="/contact" size="sm">
            Schedule a Discovery Call
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border-strong text-ink hover:border-ink transition-colors"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {/* Drawn icons, not text glyphs — ☰ / ✕ render as system emoji on
              some devices and break the type system. */}
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <>
                <path d="M4 4l10 10" />
                <path d="M14 4L4 14" />
              </>
            ) : (
              <>
                <path d="M2.5 5h13" />
                <path d="M2.5 9h13" />
                <path d="M2.5 13h13" />
              </>
            )}
          </svg>
        </button>
      </Container>

      {open ? (
        <div className="md:hidden border-t border-border bg-bg">
          <Container className="flex flex-col gap-1 py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-sm font-medium text-ink-2 hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3">
              <Button href="/contact" size="sm">
                Schedule a Discovery Call
              </Button>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
