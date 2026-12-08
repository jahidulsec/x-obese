"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";

const MarkdownViewer = ({
  url,
  className,
}: {
  url: string;
  className?: string;
}) => {
  const [content, setContent] = useState<string | null>(null);

  useEffect(() => {
    fetch(url)
      .then((res) => res.text())
      .then(setContent)
      .catch(() => setContent(""));
  }, [url]);

  if (content === null) {
    return (
      <div className="flex min-h-60 w-full max-w-prose flex-col gap-3" aria-busy>
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-4 animate-pulse rounded-full bg-muted"
            style={{ width: `${90 - (i % 3) * 15}%` }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn("prose prose-neutral dark:prose-invert", className)}
    >
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  );
};

export { MarkdownViewer };
