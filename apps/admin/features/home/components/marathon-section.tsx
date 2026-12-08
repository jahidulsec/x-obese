import { Section } from "@/components/shared/section/section";
import { Button } from "@/components/ui/button";
import { Download, MapPin, Smartphone } from "lucide-react";
import Image from "next/image";
import React from "react";

const modes = [
  {
    icon: Smartphone,
    title: "Virtual runs",
    description: "Run your own route, anywhere in the world.",
  },
  {
    icon: MapPin,
    title: "Onsite events",
    description: "Feel the full race-day experience in person.",
  },
];

function RaceBib() {
  return (
    <div className="animate-float absolute -bottom-8 -left-6 w-52 -rotate-6 rounded-xl bg-white p-4 text-ink shadow-2xl sm:-left-20">
      {/* safety pins */}
      <span className="absolute top-2 left-2 size-2 rounded-full bg-ink/20" />
      <span className="absolute top-2 right-2 size-2 rounded-full bg-ink/20" />
      <span className="absolute bottom-2 left-2 size-2 rounded-full bg-ink/20" />
      <span className="absolute right-2 bottom-2 size-2 rounded-full bg-ink/20" />

      <div className="flex items-center justify-between text-[10px] font-medium tracking-[0.2em] uppercase">
        <span className="text-brand">X-Obese</span>
        <span className="text-ink/50">5K Challenge</span>
      </div>
      <p className="my-1 text-center font-display text-6xl leading-none tracking-tight">
        0042
      </p>
      <div className="h-2 rounded-full bg-brand-accent" />
    </div>
  );
}

export default function MarathonSection() {
  return (
    <Section id="marathon" className="scroll-mt-28 py-24 sm:py-32">
      <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-brand px-6 py-16 text-white sm:px-12 lg:px-16">
        {/* track lanes */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_62px,rgb(255_255_255/0.08)_62px,rgb(255_255_255/0.08)_64px)]"
        />
        {/* finish line */}
        <div
          aria-hidden
          className="absolute inset-y-0 right-[38%] -z-10 hidden w-6 bg-[conic-gradient(rgb(255_255_255/0.18)_25%,transparent_0_50%,rgb(255_255_255/0.18)_0_75%,transparent_0)] bg-size-[24px_24px] lg:block"
        />
        <div
          aria-hidden
          className="absolute -right-24 -bottom-24 -z-10 size-96 rounded-full bg-brand-accent/30 blur-3xl"
        />

        <div className="grid items-center gap-16 lg:grid-cols-[1fr_auto]">
          <div className="flex max-w-xl flex-col gap-6">
            <span className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-white/70 uppercase">
              <span className="font-display text-sm text-brand-accent">03</span>
              <span className="h-px w-8 bg-white/30" />
              Challenge
            </span>
            <h2 className="font-display text-4xl leading-[0.95] tracking-tight uppercase sm:text-6xl">
              Marathon challenges{" "}
              <span className="text-brand-accent">made for you</span>
            </h2>
            <p className="leading-relaxed text-white/75">
              Whether you&apos;re running through your city streets or crossing
              a real finish line, our marathon challenges are designed for
              everyone.
            </p>

            <ul className="grid gap-3 sm:grid-cols-2">
              {modes.map(({ icon: Icon, title, description }) => (
                <li
                  key={title}
                  className="flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-brand-accent text-ink">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <p className="font-display text-lg uppercase">{title}</p>
                    <p className="text-sm text-white/70">{description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <Button
              size={"lg"}
              className="mt-2 h-13 w-fit rounded-full bg-brand-accent px-7 text-base font-semibold text-ink hover:bg-brand-accent/90"
            >
              <Download />
              Join a challenge
            </Button>
          </div>

          <div className="relative mx-auto">
            <div className="relative aspect-9/16 w-64 -rotate-2 overflow-hidden rounded-[2.5rem] border-[10px] border-ink bg-white shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] sm:w-72">
              <Image
                src={"/images/5k Challange Workout.svg"}
                alt="5k challenge workout screen"
                fill
                sizes="288px"
                className="object-cover object-top"
              />
            </div>
            <RaceBib />
          </div>
        </div>
      </div>
    </Section>
  );
}
