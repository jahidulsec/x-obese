import { MarkdownViewer } from "@/components/shared/markdown/markdown-viewer";
import { Section } from "@/components/shared/section/section";
import PageHeader from "@/features/home/components/page-header";
import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Privacy Policy · X-Obese",
  description:
    "How X-Obese collects, uses and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <main className="flex flex-col">
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="Your privacy matters. Here's how we collect, use and protect your personal information."
      />

      <Section className="flex justify-center pb-24">
        <article className="w-full max-w-prose">
          <MarkdownViewer url="/data/privacy.md" />
        </article>
      </Section>
    </main>
  );
}
