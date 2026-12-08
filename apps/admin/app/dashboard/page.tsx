import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionCard } from "@/components/shared/section/section";
import { PageHeading } from "@/components/shared/typography/heading";
import { Skeleton } from "@/components/ui/skeleton";
import { getAuthUser } from "@/lib/dal";
import { cn } from "@/lib/utils";
import { formatDate } from "@/utils/formatter";
import {
  StatCards,
  StatCardsSkeleton,
} from "@/features/dashboard/components/stat-cards";
import { QuickActions } from "@/features/dashboard/components/quick-actions";
import { ActiveMarathons } from "@/features/dashboard/components/active-marathons";
import { RecentBlogs } from "@/features/dashboard/components/recent-blogs";

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
};

export default async function DashboardPage() {
  const user = await getAuthUser();

  return (
    <div className="my-6 flex flex-col gap-8">
      <Section className="flex flex-col gap-1">
        <p className="text-muted-foreground text-sm">
          {formatDate(new Date())}
        </p>
        <PageHeading>
          {getGreeting()}
          {user?.name ? `, ${user.name}` : ""}
        </PageHeading>
        <p className="text-muted-foreground text-sm">
          Here&apos;s what&apos;s happening on X Obese today.
        </p>
      </Section>

      <Section>
        <React.Suspense fallback={<StatCardsSkeleton />}>
          <StatCards />
        </React.Suspense>
      </Section>

      <Section className="flex flex-col gap-3">
        <h2 className="text-sm font-medium">Quick actions</h2>
        <QuickActions />
      </Section>

      <Section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Panel
          title="Active & upcoming marathons"
          href="/dashboard/marathon"
          className="xl:col-span-2"
        >
          <React.Suspense fallback={<ListSkeleton rows={4} />}>
            <ActiveMarathons />
          </React.Suspense>
        </Panel>

        <Panel title="Latest blogs" href="/dashboard/blog">
          <React.Suspense fallback={<ListSkeleton rows={5} />}>
            <RecentBlogs />
          </React.Suspense>
        </Panel>
      </Section>
    </div>
  );
}

const Panel = ({
  title,
  href,
  className,
  children,
}: React.PropsWithChildren<{
  title: string;
  href: string;
  className?: string;
}>) => {
  return (
    <SectionCard className={cn("gap-5 p-5", className)}>
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-heading font-medium">{title}</h2>
        <Link
          href={href}
          className="text-muted-foreground hover:text-foreground flex items-center gap-1 text-xs transition-colors"
        >
          View all <ArrowRight className="size-3" />
        </Link>
      </div>
      {children}
    </SectionCard>
  );
};

const ListSkeleton = ({ rows }: { rows: number }) => {
  return (
    <div className="flex flex-col gap-3">
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} className="h-14 rounded-xl" />
      ))}
    </div>
  );
};
