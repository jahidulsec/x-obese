import { ErrorBoundary } from "@/components/shared/boundary/error-boundary";
import { NoData } from "@/components/shared/state/state";
import { Badge } from "@/components/ui/badge";
import { getMarathons } from "@/features/marathon/lib/marathon";
import { MarathonTypeBadge } from "@/features/marathon/components/badge";
import { cn } from "@/lib/utils";
import { formatDate } from "@/utils/formatter";
import { Marathon } from "@repo/database";
import { formatDistanceToNowStrict } from "date-fns";
import { CalendarDays, Podium } from "lucide-react";
import Link from "next/link";
import React from "react";

const getStatus = (marathon: Marathon) => {
  const now = Date.now();
  const start = new Date(marathon.startDate).getTime();
  const end = new Date(marathon.endDate).getTime();

  if (now < start)
    return {
      label: "Upcoming",
      detail: `Starts in ${formatDistanceToNowStrict(start)}`,
      live: false,
    };

  if (now <= end)
    return {
      label: "Live",
      detail: `Ends in ${formatDistanceToNowStrict(end)}`,
      live: true,
    };

  return { label: "Ended", detail: "Finished", live: false };
};

const ActiveMarathons = async () => {
  const res = await getMarathons({
    page: 1,
    size: 6,
    sort: "desc",
    active: "1",
  });

  const data = (res.data ?? []) as Marathon[];

  return (
    <ErrorBoundary message={res.success ? undefined : res.message}>
      {data.length === 0 ? (
        <NoData />
      ) : (
        <ul className="flex flex-col divide-y">
          {data.map((marathon) => {
            const status = getStatus(marathon);

            return (
              <li
                key={marathon.id}
                className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 flex-col gap-1.5">
                  <Link
                    href={`/dashboard/marathon/${marathon.id}`}
                    className="truncate font-medium hover:underline"
                  >
                    {marathon.title}
                  </Link>
                  <div className="text-muted-foreground flex flex-wrap items-center gap-2 text-xs">
                    <MarathonTypeBadge type={marathon.type} />
                    <span>{marathon.distanceKm} km</span>
                    <span aria-hidden>·</span>
                    <span className="flex items-center gap-1">
                      <CalendarDays className="size-3" />
                      {formatDate(marathon.startDate)} –{" "}
                      {formatDate(marathon.endDate)}
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <div className="flex flex-col items-start gap-1 sm:items-end">
                    <Badge
                      variant="outline"
                      className={cn(
                        status.live &&
                          "border-green-600/30 bg-green-600/10 text-green-700 dark:text-green-400",
                      )}
                    >
                      {status.live && (
                        <span className="size-1.5 animate-pulse rounded-full bg-current" />
                      )}
                      {status.label}
                    </Badge>
                    <span className="text-muted-foreground text-xs">
                      {status.detail}
                    </span>
                  </div>
                  <Link
                    href={`/dashboard/marathon/${marathon.id}/leaderboard`}
                    className="hover:bg-muted flex size-8 items-center justify-center rounded-lg border transition-colors"
                    title="Leaderboard"
                  >
                    <Podium className="size-4" />
                    <span className="sr-only">Leaderboard</span>
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </ErrorBoundary>
  );
};

export { ActiveMarathons };
