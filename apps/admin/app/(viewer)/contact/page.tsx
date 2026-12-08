import { Section } from "@/components/shared/section/section";
import PageHeader from "@/features/home/components/page-header";
import { cn } from "@/lib/utils";
import {
  ArrowUpRight,
  Bug,
  Clock,
  CreditCard,
  Globe,
  KeyRound,
  Lightbulb,
  LifeBuoy,
  Mail,
  MessageSquareHeart,
  RefreshCw,
  type LucideIcon,
} from "lucide-react";
import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Contact us · X-Obese",
  description:
    "Get help with the X-Obese app — reach our support team, share feedback or report a problem.",
};

const channels: {
  icon: LucideIcon;
  title: string;
  description: string;
  label: string;
  href: string;
  tone: string;
}[] = [
  {
    icon: Mail,
    title: "Email support",
    description: "Questions, account help or something not working right.",
    label: "support@xobese.com",
    href: "mailto:support@xobese.com",
    tone: "bg-brand/10 text-brand",
  },
  {
    icon: MessageSquareHeart,
    title: "Feedback & ideas",
    description: "We're always looking to improve — tell us what you think.",
    label: "feedback@xobese.com",
    href: "mailto:feedback@xobese.com",
    tone: "bg-brand-accent/15 text-amber-600",
  },
  {
    icon: Globe,
    title: "Help center",
    description: "Browse guides and answers on our support website.",
    label: "xobese.com/support",
    href: "https://www.xobese.com/support",
    tone: "bg-emerald-500/10 text-emerald-600",
  },
];

const topics: { icon: LucideIcon; label: string }[] = [
  { icon: KeyRound, label: "Troubleshooting login or app issues" },
  {
    icon: RefreshCw,
    label: "Syncing data with Apple Health or Google Fit",
  },
  { icon: CreditCard, label: "Billing and subscription inquiries" },
  { icon: Lightbulb, label: "Feature requests and suggestions" },
  { icon: Bug, label: "Bug reports and crash issues" },
];

export default function ContactPage() {
  return (
    <main className="flex flex-col">
      <PageHeader
        eyebrow="Contact us"
        title={
          <>
            We&apos;re here to{" "}
            <span className="bg-linear-to-r from-brand to-[#3b8bff] bg-clip-text text-transparent">
              help
            </span>
          </>
        }
        description="Need help, have a question or want to report a problem? Reach out and our team will get back to you."
      />

      <Section className="flex flex-col gap-4 pb-24">
        {/* contact channels */}
        <ul className="grid gap-4 md:grid-cols-3">
          {channels.map(
            ({ icon: Icon, title, description, label, href, tone }) => (
              <li key={title}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="group flex h-full flex-col gap-5 rounded-3xl border bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgb(0_0_0/0.25)]"
                >
                  <span
                    className={cn(
                      "flex size-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110",
                      tone,
                    )}
                  >
                    <Icon className="size-6" />
                  </span>
                  <div className="flex flex-col gap-2">
                    <h2 className="text-lg font-semibold">{title}</h2>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {description}
                    </p>
                  </div>
                  <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium">
                    {label}
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </li>
            ),
          )}
        </ul>

        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          {/* topics */}
          <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-muted/60 p-8 sm:p-10">
            <div
              aria-hidden
              className="absolute -top-24 -right-24 -z-10 size-80 rounded-full bg-brand/10 blur-3xl"
            />
            <span className="flex size-12 items-center justify-center rounded-2xl bg-background text-brand">
              <LifeBuoy className="size-6" />
            </span>
            <h2 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">
              Common topics{" "}
              <span className="text-muted-foreground">we help with</span>
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {topics.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 rounded-2xl border bg-background p-4 text-sm"
                >
                  <Icon className="size-4 shrink-0 text-brand" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* hours */}
          <div className="relative isolate flex flex-col overflow-hidden rounded-[2.5rem] bg-foreground p-8 text-background sm:p-10">
            <div
              aria-hidden
              className="absolute -bottom-32 -left-24 -z-10 size-80 rounded-full bg-brand/40 blur-[100px]"
            />
            <span className="flex size-12 items-center justify-center rounded-2xl bg-background/10">
              <Clock className="size-6" />
            </span>
            <h2 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">
              Support hours
            </h2>
            <p className="mt-3 text-background/60">
              We typically respond within{" "}
              <strong className="text-background">24–48 hours</strong> during
              business hours.
            </p>

            <dl className="mt-auto flex flex-col gap-3 pt-8 text-sm">
              <div className="flex items-center justify-between gap-4 border-b border-background/10 pb-3">
                <dt className="text-background/60">Monday – Friday</dt>
                <dd className="font-medium">9:00 AM – 6:00 PM</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-background/60">Time zone</dt>
                <dd className="font-medium">GMT+6</dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>
    </main>
  );
}
