"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { ChevronDown, Download } from "lucide-react";
import React from "react";

export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.impala.x_obese";

function AndroidIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M17.6 9.48l1.84-3.18a.4.4 0 0 0-.69-.4l-1.87 3.23A11.4 11.4 0 0 0 12 8.15c-1.75 0-3.4.36-4.88.98L5.25 5.9a.4.4 0 0 0-.69.4L6.4 9.48A10.78 10.78 0 0 0 1 18h22a10.78 10.78 0 0 0-5.4-8.52zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z" />
    </svg>
  );
}

function AppleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M16.37 12.73c-.02-2.3 1.88-3.4 1.97-3.46-1.07-1.57-2.74-1.78-3.34-1.8-1.42-.15-2.77.83-3.5.83-.72 0-1.83-.81-3.01-.79-1.55.02-2.98.9-3.78 2.29-1.61 2.8-.41 6.94 1.16 9.21.77 1.11 1.68 2.36 2.88 2.31 1.16-.05 1.59-.75 2.99-.75 1.39 0 1.79.75 3.01.72 1.24-.02 2.03-1.13 2.79-2.25.88-1.29 1.24-2.53 1.26-2.6-.03-.01-2.42-.93-2.43-3.71zM14.08 5.98c.64-.77 1.07-1.85.95-2.92-.92.04-2.03.61-2.69 1.38-.59.68-1.11 1.78-.97 2.83 1.02.08 2.07-.52 2.71-1.29z" />
    </svg>
  );
}

type DownloadAppMenuProps = {
  className?: string;
  children?: React.ReactNode;
  align?: "start" | "center" | "end";
};

export function DownloadAppMenu({
  className,
  children = "Download App",
  align = "start",
}: DownloadAppMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button size={"lg"} className={cn("group", className)} />}
      >
        <Download />
        {children}
        <ChevronDown className="transition-transform group-data-popup-open:rotate-180" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} sideOffset={8} className="min-w-56">
        <DropdownMenuItem
          render={
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" />
          }
          className="cursor-pointer py-2.5"
        >
          <AndroidIcon className="size-5 text-[#3DDC84]" />
          <span className="flex flex-col">
            <span className="font-medium">Android</span>
            <span className="text-xs text-muted-foreground">
              Get it on Google Play
            </span>
          </span>
        </DropdownMenuItem>
        <DropdownMenuItem disabled className="py-2.5">
          <AppleIcon className="size-5" />
          <span className="flex flex-col">
            <span className="font-medium">iOS</span>
            <span className="text-xs text-muted-foreground">App Store</span>
          </span>
          <span className="ml-auto rounded-full bg-foreground/10 px-2 py-0.5 text-[10px] font-medium tracking-wide uppercase">
            Coming soon
          </span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
