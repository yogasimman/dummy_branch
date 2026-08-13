"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import ReachabilityBadge from "./ReachabilityBadge";
import { siteConfig } from "@/lib/data";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/faq", label: "FAQ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur"
      style={{ borderColor: "var(--line)", background: "rgba(246, 245, 241, 0.9)" }}
    >
      <div className="container-wide flex items-center justify-between h-[76px]">
        <Link
          href="/"
          className="text-h3 font-display font-semibold tracking-tight"
          style={{ fontFamily: "var(--font-fraunces)" }}
        >
          Continuum <span style={{ color: "var(--accent)" }}>Home Care</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium"
              style={{
                color: pathname === link.href ? "var(--text)" : "var(--text-muted)",
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <ReachabilityBadge />
          <Link href="/contact" className="btn btn-primary">
            Request care
          </Link>
        </div>

        <button
          className="lg:hidden flex items-center justify-center w-11 h-11 -mr-2"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <span className="sr-only">Menu</span>
          {open ? (
            <X size={22} strokeWidth={1.8} aria-hidden />
          ) : (
            <Menu size={22} strokeWidth={1.8} aria-hidden />
          )}
        </button>
      </div>

      {open && (
        <div
          className="lg:hidden border-t"
          style={{ borderColor: "var(--line)", background: "var(--bg)" }}
        >
          <nav className="container-wide flex flex-col py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium border-b"
                style={{ borderColor: "var(--line)" }}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 pt-4">
              <a href={`tel:${siteConfig.phonePlaceholder.replace(/\s/g, "")}`} className="btn btn-secondary">
                <Phone size={16} strokeWidth={1.8} aria-hidden />
                Call now
              </a>
              <Link href="/contact" className="btn btn-primary">
                Request care
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
