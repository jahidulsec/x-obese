import { Section } from "@/components/shared/section/section";
import { ArrowUpRight, BookOpen, CalendarCheck, Trophy } from "lucide-react";
import Image from "next/image";
import React from "react";
import SectionEyebrow from "./section-eyebrow";

export default function FeaturesSection() {
  return (
    <Section id="features" className="scroll-mt-28 py-24 sm:py-32">
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="flex flex-col gap-5">
          <SectionEyebrow index="01" label="Features" />
          <h2 className="max-w-2xl font-display text-4xl leading-[0.95] tracking-tight uppercase sm:text-6xl">
            Built for every kind of mover
          </h2>
        </div>
        <p className="max-w-sm text-muted-foreground">
          Whether you&apos;re taking your first walk or training for race day,
          X-Obese adapts to where you are.
        </p>
      </div>

      <ul className="grid gap-4 md:grid-cols-2 md:grid-rows-2">
        {/* Plan setup — tall card */}
        <li className="group relative isolate flex min-h-[32rem] flex-col overflow-hidden rounded-[2rem] bg-brand p-8 text-white md:row-span-2">
          <div
            aria-hidden
            className="absolute -right-20 -bottom-20 -z-10 size-80 rounded-full bg-white/10 blur-2xl"
          />
          <div className="flex items-start justify-between">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-white/15">
              <CalendarCheck className="size-6" />
            </span>
            <span className="font-display text-5xl text-white/20">01</span>
          </div>
          <h3 className="mt-8 font-display text-3xl uppercase">Plan setup</h3>
          <p className="mt-3 max-w-sm leading-relaxed text-white/75">
            Pick a goal — gain muscle, keep fit or lose weight — and get a
            weekly plan that fits your schedule.
          </p>

          <div className="relative mt-auto flex flex-col gap-3 pt-10">
            <div className="w-fit rounded-2xl bg-white p-3 shadow-xl transition-transform duration-500 group-hover:-translate-y-1 group-hover:-rotate-1">
              <Image
                src={"/images/goal.svg"}
                alt="Choose your workout goal"
                width={280}
                height={136}
              />
            </div>
            <div className="ml-auto w-fit rounded-2xl bg-white px-4 py-2 shadow-xl transition-transform duration-500 group-hover:translate-y-1 group-hover:rotate-1">
              <Image
                src={"/images/plan.png"}
                alt="Create a workout plan"
                width={260}
                height={64}
              />
            </div>
          </div>
        </li>

        {/* Marathon */}
        <li className="group relative isolate flex flex-col overflow-hidden rounded-[2rem] bg-brand-accent p-8 text-ink">
          <div className="flex items-start justify-between">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-ink/10">
              <Trophy className="size-6" />
            </span>
            <span className="font-display text-5xl text-ink/15">02</span>
          </div>
          <div className="mt-6 grid items-end gap-6 sm:grid-cols-[1fr_auto]">
            <div>
              <h3 className="font-display text-3xl uppercase">Marathon</h3>
              <p className="mt-3 max-w-xs leading-relaxed text-ink/70">
                Join virtual or onsite challenges, track your distance and
                celebrate every finish line.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-3 shadow-lg transition-transform duration-500 group-hover:-rotate-2">
              <Image
                src={"/images/marathon.svg"}
                alt="February 5k challenge run"
                width={220}
                height={77}
              />
            </div>
          </div>
        </li>

        {/* Blog */}
        <li className="group relative isolate flex flex-col overflow-hidden rounded-[2rem] bg-ink p-8 text-white">
          <div
            aria-hidden
            className="absolute -top-16 -right-16 -z-10 size-64 rounded-full bg-brand/40 blur-3xl"
          />
          <div className="flex items-start justify-between">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-white/10">
              <BookOpen className="size-6" />
            </span>
            <span className="font-display text-5xl text-white/15">03</span>
          </div>
          <div className="mt-6 flex items-end justify-between gap-6">
            <div>
              <h3 className="font-display text-3xl uppercase">Blog</h3>
              <p className="mt-3 max-w-xs leading-relaxed text-white/65">
                Practical guides on training, nutrition and recovery to keep
                you moving forward.
              </p>
            </div>
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/20 transition-colors duration-300 group-hover:border-brand-accent group-hover:bg-brand-accent group-hover:text-ink">
              <ArrowUpRight className="size-5" />
            </span>
          </div>
        </li>
      </ul>
    </Section>
  );
}
