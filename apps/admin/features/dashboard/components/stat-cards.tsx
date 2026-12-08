import { ErrorBoundary } from "@/components/shared/boundary/error-boundary";
import { Skeleton } from "@/components/ui/skeleton";
import { formatNumber } from "@/utils/formatter";
import { Activity, FileText, Image, Route } from "lucide-react";
import Link from "next/link";
import React from "react";
import { getDashboardStats } from "../lib/dashboard";

type StatCardProps = {
  label: string;
  value: number;
  hint: string;
  href: string;
  icon: React.ReactNode;
};

const StatCard = ({ label, value, hint, href, icon }: StatCardProps) => {
  return (
    <Link
      href={href}
      className="group bg-card ring-foreground/10 hover:ring-primary/40 flex flex-col gap-4 rounded-2xl p-5 ring-1 transition-all hover:shadow-sm"
    >
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground text-sm font-medium">{label}</p>
        <span className="bg-primary/15 text-foreground group-hover:bg-primary/25 flex size-9 items-center justify-center rounded-xl transition-colors [&>svg]:size-4">
          {icon}
        </span>
      </div>
      <div className="flex flex-col gap-1">
        <p className="font-heading text-3xl font-semibold tabular-nums">
          {formatNumber(value)}
        </p>
        <p className="text-muted-foreground text-xs">{hint}</p>
      </div>
    </Link>
  );
};

const StatCards = async () => {
  const stats = await getDashboardStats();

  return (
    <ErrorBoundary message={stats.error}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Marathons"
          value={stats.marathons}
          hint={`${formatNumber(stats.onsiteMarathons)} onsite · ${formatNumber(stats.virtualMarathons)} virtual`}
          href="/dashboard/marathon"
          icon={<Route />}
        />
        <StatCard
          label="Active Marathons"
          value={stats.activeMarathons}
          hint="Live or upcoming events"
          href="/dashboard/marathon"
          icon={<Activity />}
        />
        <StatCard
          label="Blogs"
          value={stats.blogs}
          hint="Published articles"
          href="/dashboard/blog"
          icon={<FileText />}
        />
        <StatCard
          label="Banners"
          value={stats.banners}
          hint="Shown in the mobile app"
          href="/dashboard/banner"
          icon={<Image />}
        />
      </div>
    </ErrorBoundary>
  );
};

const StatCardsSkeleton = () => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={i} className="h-34 rounded-2xl" />
      ))}
    </div>
  );
};

export { StatCards, StatCardsSkeleton };
