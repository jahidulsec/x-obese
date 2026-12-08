import { Section } from "@/components/shared/section/section";
import React from "react";

export default function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: React.PropsWithChildren<{
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
}>) {
  return (
    <div className="relative isolate -mt-20 overflow-hidden pt-28">
      {/* ambient background — matches the home hero */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(50rem_24rem_at_50%_-10%,color-mix(in_oklch,var(--color-brand)_14%,transparent),transparent),radial-gradient(24rem_16rem_at_85%_30%,color-mix(in_oklch,var(--color-brand-accent)_14%,transparent),transparent)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-size-[56px_56px] mask-[radial-gradient(ellipse_at_top,black_20%,transparent_70%)] opacity-60"
      />

      <Section className="flex flex-col items-center gap-5 pt-10 pb-14 text-center sm:pb-20">
        <span className="animate-fade-up text-sm font-medium tracking-wide text-brand uppercase">
          {eyebrow}
        </span>
        <h1 className="animate-fade-up max-w-3xl text-4xl font-semibold tracking-tight text-balance [animation-delay:80ms] sm:text-6xl">
          {title}
        </h1>
        {description && (
          <p className="animate-fade-up max-w-xl text-base text-pretty text-muted-foreground [animation-delay:160ms] sm:text-lg">
            {description}
          </p>
        )}
        {children}
      </Section>
    </div>
  );
}
