import { getBanners } from "@/features/banner/lib/banner";
import { getBlogs } from "@/features/blog/lib/blog";
import { getMarathons } from "@/features/marathon/lib/marathon";

/**
 * Aggregated overview stats for the dashboard home.
 * Uses `size: 1` requests and reads `pagination.total_count` so no
 * dedicated stats endpoint is required.
 */
export const getDashboardStats = async () => {
  const [marathons, active, onsite, virtual, blogs, banners] =
    await Promise.all([
      getMarathons({ page: 1, size: 1, sort: "desc" }),
      getMarathons({ page: 1, size: 1, sort: "desc", active: "1" }),
      getMarathons({ page: 1, size: 1, sort: "desc", type: "onsite" }),
      getMarathons({ page: 1, size: 1, sort: "desc", type: "virtual" }),
      getBlogs({ page: 1, size: 1, sort: "desc" }),
      getBanners({ page: 1, size: 1, sort: "desc" }),
    ]);

  const count = (res: { pagination?: { total_count: number } }) =>
    res.pagination?.total_count ?? 0;

  const failed = [marathons, active, onsite, virtual, blogs, banners].find(
    (res) => !res.success,
  );

  return {
    error: failed?.message as string | undefined,
    marathons: count(marathons),
    activeMarathons: count(active),
    onsiteMarathons: count(onsite),
    virtualMarathons: count(virtual),
    blogs: count(blogs),
    banners: count(banners),
  };
};
