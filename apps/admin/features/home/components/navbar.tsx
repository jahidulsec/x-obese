"use client";

import { Logo } from "@/components/shared/logo/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Download, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const links = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Marathon", href: "/#marathon" },
  { label: "Contact", href: "/contact" },
];

function Wordmark() {
  return (
    <Link
      href={"/"}
      aria-label="X-Obese home"
      className="flex items-center gap-1.5"
    >
      <Logo size={24} />
      <span className="font-display text-lg tracking-tight uppercase">
        Obese
      </span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <div
        className={cn(
          "container mx-auto flex items-center justify-between gap-4 rounded-full border border-white/10 bg-ink/80 py-2 pr-2 pl-5 text-white backdrop-blur-xl transition-shadow duration-300",
          scrolled && "bg-ink/90 shadow-[0_16px_40px_-16px_rgb(7_14_31/0.6)]",
        )}
      >
        <Wordmark />

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1 text-sm">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex items-center rounded-full px-4 py-2 text-white/65 transition-colors hover:text-white",
                      active && "text-white",
                    )}
                  >
                    {link.label}
                    <span
                      className={cn(
                        "absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-brand-accent transition-opacity",
                        active ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button
            size={"lg"}
            className="hidden rounded-full bg-brand-accent px-5 font-semibold text-ink hover:bg-brand-accent/90 sm:inline-flex"
          >
            <Download />
            Download App
          </Button>

          <Sheet>
            <SheetTrigger
              render={
                <Button
                  size={"icon-lg"}
                  variant={"ghost"}
                  className="rounded-full text-white hover:bg-white/10 hover:text-white md:hidden"
                  aria-label="Open menu"
                />
              }
            >
              <Menu />
            </SheetTrigger>
            <SheetContent
              side="top"
              className="border-white/10 bg-ink px-6 pt-6 pb-8 text-white [&_[data-slot=sheet-close]]:text-white"
            >
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Wordmark />
              <nav aria-label="Mobile" className="mt-8">
                <ul className="flex flex-col divide-y divide-white/10 border-y border-white/10">
                  {links.map((link) => (
                    <li key={link.href}>
                      <SheetClose
                        nativeButton={false}
                        render={<Link href={link.href} />}
                        className="flex items-center justify-between py-4 font-display text-2xl uppercase"
                      >
                        {link.label}
                        <ArrowUpRight className="size-5 text-brand-accent" />
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>
              <Button
                size={"lg"}
                className="mt-6 h-12 w-full rounded-full bg-brand-accent text-base font-semibold text-ink hover:bg-brand-accent/90"
              >
                <Download />
                Download App
              </Button>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
