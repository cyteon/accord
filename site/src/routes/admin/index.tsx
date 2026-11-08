import { createAsync } from "@solidjs/router";
import { getOverview } from "~/lib/api/admin";

export default function AdminOverview() {
  const overview = createAsync(() => getOverview());
  const compact = new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  });

  return (
    <div class="bg-panel w-full rounded-lg p-5 px-7">
      <h1 class="text-2xl font-bold mb-4">Overview</h1>

      <div class="grid grid-cols-3 gap-4">
        <div class="bg-card rounded-md p-5">
          <p class="font-semibold text-muted-fg">Total users</p>

          <p class="text-3xl mt-1 font-bold">
            {compact.format(overview()?.totalUsers ?? 0)}
          </p>
        </div>

        <div class="bg-card rounded-md p-5">
          <p class="font-semibold text-muted-fg">Total messages</p>

          <p class="text-3xl mt-1 font-bold">
            {compact.format(overview()?.totalMessages ?? 0)}
          </p>
        </div>

        <div class="bg-card rounded-md p-5">
          <p class="font-semibold text-muted-fg">Online users</p>

          <Show
            when={overview()?.onlineUsers !== -1}
            fallback={<p class="text-red mt-1 text-3xl">gateway offline</p>}
          >
            <p class="text-3xl mt-1 font-bold">
              {compact.format(overview()?.onlineUsers ?? 0)}
            </p>
          </Show>
        </div>
      </div>
    </div>
  );
}
