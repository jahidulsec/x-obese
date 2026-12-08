import React from "react";

export default function SectionEyebrow({ index, label }: { index: string; label: string }) {
  return (
    <span className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
      <span className="font-display text-sm text-brand">{index}</span>
      <span className="h-px w-8 bg-border" />
      {label}
    </span>
  );
}
