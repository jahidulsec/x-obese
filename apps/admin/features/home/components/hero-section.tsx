import { Section } from "@/components/shared/section/section";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Flame, Footprints } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const stats = [
  { value: "03", label: "Goal tracks" },
  { value: "5K", label: "Challenge runs" },
  { value: "24/7", label: "Progress tracking" },
];

const ticker = [
  "Lose weight",
  "Gain muscle",
  "Keep fit",
  "Weekly plans",
  "Virtual runs",
  "Onsite marathons",
  "Track every step",
];

function ProgressRing() {
  // decorative activity ring behind the phone
  const r = 46;
  const c = 2 * Math.PI * r;
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      className="absolute top-1/2 left-1/2 -z-10 size-[30rem] -translate-x-1/2 -translate-y-1/2 -rotate-90 sm:size-[34rem]"
    >
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        strokeWidth="1.5"
        className="stroke-white/10"
      />
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray={`${c * 0.72} ${c}`}
        className="stroke-brand-accent"
      />
      <circle
        cx="50"
        cy="50"
        r={r - 6}
        fill="none"
        strokeWidth="1"
        strokeLinecap="round"
        strokeDasharray={`${c * 0.45} ${c}`}
        className="stroke-brand"
      />
    </svg>
  );
}

function Ticker() {
  const items = [...ticker, ...ticker];
  return (
    <div className="relative -mx-2 -rotate-1 overflow-hidden border-y-2 border-ink bg-brand-accent py-4 text-ink">
      <ul className="animate-marquee flex w-max items-center gap-8 font-display text-xl tracking-tight uppercase sm:text-2xl">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-8" aria-hidden={i >= ticker.length}>
            {item}
            <span className="size-2.5 rotate-45 bg-ink" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HeroSection() {
  return (
    <div className="relative isolate -mt-20 overflow-hidden bg-ink pt-28 text-white">
      {/* glows */}
      <div
        aria-hidden
        className="absolute -top-40 -left-40 -z-10 size-[40rem] rounded-full bg-brand/35 blur-[140px]"
      />
      <div
        aria-hidden
        className="absolute right-0 bottom-0 -z-10 size-[28rem] rounded-full bg-brand/25 blur-[120px]"
      />
      {/* running-track lanes */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(115deg,transparent_0,transparent_78px,rgb(255_255_255/0.04)_78px,rgb(255_255_255/0.04)_80px)]"
      />

      <Section className="grid items-center gap-16 pt-10 pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:pb-28">
        <div className="flex flex-col items-start gap-8">
          <span className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-white/80 uppercase backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-accent opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-brand-accent" />
            </span>
            Plan · Track · Run
          </span>

          <h1 className="animate-fade-up font-display text-6xl leading-[0.9] tracking-tight uppercase [animation-delay:80ms] sm:text-7xl xl:text-8xl">
            Start strong.
            <br />
            Stay{" "}
            <span className="relative inline-block text-brand-accent">
              fit.
              <svg
                aria-hidden
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full text-brand"
              >
                <path
                  d="M2 9C50 3 150 1 198 6"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </span>
          </h1>

          <p className="animate-fade-up max-w-md text-base leading-relaxed text-pretty text-white/65 [animation-delay:160ms] sm:text-lg">
            Your personal fitness companion. Get a weekly plan built around
            your goal, track every workout, and take on marathon challenges —
            virtual or on the start line.
          </p>

          <div className="animate-fade-up flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
            <Button
              size={"lg"}
              className="h-13 rounded-full bg-brand-accent px-7 text-base font-semibold text-ink hover:bg-brand-accent/90"
            >
              <Download />
              Download App
            </Button>
            <Button
              size={"lg"}
              variant={"ghost"}
              className="h-13 rounded-full border border-white/20 px-7 text-base text-white hover:bg-white/10 hover:text-white"
              nativeButton={false}
              render={<Link href={"/#how-it-works"} />}
            >
              How it works
              <ArrowRight />
            </Button>
          </div>

          <dl className="animate-fade-up mt-4 grid w-full max-w-lg grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-6 [animation-delay:320ms]">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1 px-4 first:pl-0">
                <dt className="order-2 text-xs tracking-wide text-white/50 uppercase">
                  {stat.label}
                </dt>
                <dd className="font-display text-3xl sm:text-4xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* phone */}
        <div className="animate-fade-up relative mx-auto [animation-delay:200ms]">
          <ProgressRing />

          <div className="relative aspect-9/19 w-64 rotate-3 overflow-hidden rounded-[2.75rem] border-[10px] border-[#1b2338] bg-white shadow-[0_50px_100px_-30px_rgb(0_93_204/0.6)] sm:w-72">
            <div className="absolute top-2 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-[#1b2338]" />
            <Image
              src={"/images/Home 2.jpg"}
              alt="X-Obese app home screen"
              fill
              priority
              sizes="288px"
              className="object-cover object-top"
            />
          </div>

          <div className="animate-float absolute top-16 -left-10 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 text-ink shadow-xl sm:-left-24">
            <span className="flex size-10 items-center justify-center rounded-xl bg-orange-500 text-white">
              <Flame className="size-5" />
            </span>
            <span>
              <span className="block text-xs text-ink/60">Burned today</span>
              <span className="block font-display text-lg">540 kcal</span>
            </span>
          </div>

          <div className="animate-float-slow absolute -right-8 bottom-24 flex items-center gap-3 rounded-2xl bg-brand p-3 pr-5 text-white shadow-xl sm:-right-20">
            <span className="flex size-10 items-center justify-center rounded-xl bg-white/15">
              <Footprints className="size-5" />
            </span>
            <span>
              <span className="block text-xs text-white/70">Distance</span>
              <span className="block font-display text-lg">4.2 / 5 km</span>
            </span>
          </div>
        </div>
      </Section>

      <div className="pb-10">
        <Ticker />
      </div>
    </div>
  );
}
