import { MarkdownViewer } from "@/components/shared/markdown/markdown-viewer";
import { Section } from "@/components/shared/section/section";
import PageHeader from "@/features/home/components/page-header";
import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Terms & Conditions · X-Obese",
  description: "The terms that govern your use of the X-Obese app and services.",
};

export default function TermsPage() {
  return (
    <main className="flex flex-col">
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Please read these terms carefully before using the X-Obese app and services."
      />

      <Section className="flex justify-center pb-24">
        <article className="w-full max-w-prose">
          <MarkdownViewer url="/data/terms.md" />
        </article>
      </Section>
    </main>
  );
}
