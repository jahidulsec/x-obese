import { Logo } from "@/components/shared/logo/logo";
import { Section } from "@/components/shared/section/section";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import Link from "next/link";
import React from "react";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Features", href: "/#features" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "Marathon", href: "/#marathon" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Contact us", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },
];

export default function FooterSection() {
  return (
    <footer className="px-2 pb-2">
      <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-ink text-white">
        <div
          aria-hidden
          className="absolute -top-40 left-1/2 -z-10 h-80 w-200 -translate-x-1/2 rounded-full bg-brand/40 blur-[120px]"
        />
        {/* running-track lanes, as in the hero */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(115deg,transparent_0,transparent_78px,rgb(255_255_255/0.03)_78px,rgb(255_255_255/0.03)_80px)]"
        />

        <Section className="flex flex-col gap-16 pt-10 sm:pt-12">
          {/* CTA panel */}
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-brand-accent px-6 py-10 text-ink sm:px-12 sm:py-14">
            {/* finish-line checker */}
            <div
              aria-hidden
              className="absolute inset-y-0 right-0 -z-10 w-10 bg-[conic-gradient(rgb(7_14_31/0.12)_25%,transparent_0_50%,rgb(7_14_31/0.12)_0_75%,transparent_0)] bg-size-[20px_20px] sm:w-16"
            />
            <div className="flex flex-col items-start justify-between gap-8 pr-10 md:flex-row md:items-end sm:pr-16">
              <div className="flex max-w-2xl flex-col gap-4">
                <span className="text-xs font-medium tracking-[0.2em] uppercase opacity-70">
                  Ready when you are
                </span>
                <h2 className="font-display text-4xl leading-[0.95] tracking-tight text-balance uppercase sm:text-6xl">
                  Empowering every step of fitness
                </h2>
                <p className="text-ink/70">Start today, stay fit forever.</p>
              </div>
              <Button
                size={"lg"}
                className="h-13 shrink-0 rounded-full bg-ink px-7 text-base font-semibold text-white hover:bg-ink/85"
              >
                <Download />
                Download App
              </Button>
            </div>
          </div>

          {/* links */}
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div className="flex flex-col gap-4">
              <Link
                href={"/"}
                aria-label="X-Obese home"
                className="flex w-fit items-center gap-1.5"
              >
                <Logo size={24} />
                <span className="font-display text-lg tracking-tight uppercase">
                  Obese
                </span>
              </Link>
              <p className="max-w-xs text-sm leading-relaxed text-white/55">
                Your personal fitness companion for plans, tracking and
                marathon challenges.
              </p>
            </div>

            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h3 className="mb-5 text-xs font-medium tracking-[0.2em] text-white/40 uppercase">
                  {column.title}
                </h3>
                <ul className="flex flex-col gap-3 text-sm">
                  {column.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group inline-flex items-center gap-1 text-white/75 transition-colors hover:text-brand-accent"
                      >
                        {item.label}
                        <ArrowUpRight className="size-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div>
              <h3 className="mb-5 text-xs font-medium tracking-[0.2em] text-white/40 uppercase">
                Support
              </h3>
              <a
                href="mailto:support@xobese.com"
                className="inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-brand-accent"
              >
                <Mail className="size-4" />
                support@xobese.com
              </a>
            </div>
          </div>

          {/* bottom bar */}
          <div className="flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
            <p>© {new Date().getFullYear()} X-Obese. All rights reserved.</p>
            <p>Plan · Track · Run</p>
          </div>
        </Section>

        {/* oversized wordmark */}
        <p
          aria-hidden
          className="mb-[-0.18em] bg-linear-to-b from-white/15 to-transparent bg-clip-text text-center font-display text-[22vw] leading-none tracking-tighter text-transparent uppercase select-none"
        >
          X-Obese
        </p>
      </div>
    </footer>
  );
}
