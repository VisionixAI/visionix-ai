"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { PRODUCT_REPO, SITE_NAME } from "@/lib/site";

const links = [
  { href: "/#demo", label: "Demo" },
  { href: "/#install", label: "Install" },
  { href: "/docs", label: "Docs" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0b0b]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="text-[15px] font-medium tracking-tight text-[#f2f2f0]"
        >
          {SITE_NAME}
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-[#a3a39e] md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[#f2f2f0]"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={PRODUCT_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#f2f2f0] underline decoration-white/25 underline-offset-4 hover:decoration-white"
          >
            GitHub
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-[#f2f2f0] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-white/10 px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3 text-sm">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-1 text-[#d4d4d0]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={PRODUCT_REPO}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 text-[#d4d4d0]"
              onClick={() => setOpen(false)}
            >
              GitHub
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
