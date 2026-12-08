import { FilePlus2, ImagePlus, PlusCircle, Podium } from "lucide-react";
import Link from "next/link";
import React from "react";

const actions = [
  {
    title: "New Marathon",
    description: "Create an onsite or virtual event",
    href: "/dashboard/marathon/add",
    icon: <PlusCircle />,
  },
  {
    title: "Write a Blog",
    description: "Publish a new article",
    href: "/dashboard/blog/add",
    icon: <FilePlus2 />,
  },
  {
    title: "Manage Banners",
    description: "Update promotional banners",
    href: "/dashboard/banner",
    icon: <ImagePlus />,
  },
  {
    title: "Leaderboards",
    description: "Review marathon rankings",
    href: "/dashboard/marathon",
    icon: <Podium />,
  },
];

const QuickActions = () => {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {actions.map((action) => (
        <Link
          key={action.title}
          href={action.href}
          className="group hover:bg-muted/60 flex items-center gap-3 rounded-2xl border border-dashed p-4 transition-colors"
        >
          <span className="bg-muted group-hover:bg-primary/20 flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors [&>svg]:size-5">
            {action.icon}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-medium">{action.title}</p>
            <p className="text-muted-foreground truncate text-xs">
              {action.description}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export { QuickActions };
