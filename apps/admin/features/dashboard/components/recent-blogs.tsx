import { ErrorBoundary } from "@/components/shared/boundary/error-boundary";
import { NoData } from "@/components/shared/state/state";
import { getBlogs } from "@/features/blog/lib/blog";
import { formatDate } from "@/utils/formatter";
import { Blogs } from "@repo/database";
import { Clock } from "lucide-react";
import Link from "next/link";
import React from "react";

const RecentBlogs = async () => {
  const res = await getBlogs({ page: 1, size: 5, sort: "desc" });

  const data = (res.data ?? []) as Blogs[];

  return (
    <ErrorBoundary message={res.success ? undefined : res.message}>
      {data.length === 0 ? (
        <NoData />
      ) : (
        <ul className="flex flex-col divide-y">
          {data.map((blog) => (
            <li key={blog.id} className="py-3 first:pt-0 last:pb-0">
              <Link
                href={`/dashboard/blog/${blog.id}`}
                className="group flex items-center gap-3"
              >
                {blog.imagePath ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={blog.imagePath}
                    alt=""
                    className="bg-muted size-12 shrink-0 rounded-lg object-cover"
                  />
                ) : (
                  <div className="bg-muted size-12 shrink-0 rounded-lg" />
                )}
                <div className="flex min-w-0 flex-col gap-1">
                  <p className="truncate text-sm font-medium group-hover:underline">
                    {blog.title}
                  </p>
                  <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                    {formatDate(blog.createdAt)}
                    <span aria-hidden>·</span>
                    <Clock className="size-3" />
                    {blog.readTime} min read
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </ErrorBoundary>
  );
};

export { RecentBlogs };
