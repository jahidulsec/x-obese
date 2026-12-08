import { Section } from "@/components/shared/section/section";
import SectionEyebrow from "@/features/home/components/section-eyebrow";
import { Activity, Flag, Target, type LucideIcon } from "lucide-react";
import React from "react";

const steps: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Target,
    title: "Pick your goal",
    description:
      "Lose weight, gain muscle or keep fit — tell us where you want to go.",
  },
  {
    icon: Activity,
    title: "Follow your plan",
    description:
      "Get a weekly routine that fits your schedule and track every session.",
  },
  {
    icon: Flag,
    title: "Cross the line",
    description:
      "Put your progress to the test in virtual and onsite marathon challenges.",
  },
];

export default function HowItWorksSection() {
  return (
    <div id="how-it-works" className="scroll-mt-28 border-y bg-muted/50">
      <Section className="py-24 sm:py-28">
        <div className="mb-14 flex flex-col gap-5">
          <SectionEyebrow index="02" label="How it works" />
          <h2 className="max-w-2xl font-display text-4xl leading-[0.95] tracking-tight uppercase sm:text-6xl">
            Three steps to your finish line
          </h2>
        </div>

        <ol className="relative grid gap-10 md:grid-cols-3 md:gap-6">
          {/* dashed track connecting the steps */}
          <div
            aria-hidden
            className="absolute top-7 right-[16%] left-[16%] hidden border-t-2 border-dashed border-brand/30 md:block"
          />
          {steps.map(({ icon: Icon, title, description }, i) => (
            <li
              key={title}
              className="relative flex flex-col items-start gap-5 md:items-center md:text-center"
            >
              <span className="relative flex size-14 items-center justify-center rounded-full bg-ink text-white ring-8 ring-muted">
                <Icon className="size-6" />
                <span className="absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full bg-brand-accent font-display text-xs text-ink">
                  {i + 1}
                </span>
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-xl uppercase">{title}</h3>
                <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </div>
  );
}
