import { createAsync } from "@solidjs/router";
import { createResource, createSignal, For } from "solid-js";
import { getUserList } from "~/lib/api/admin";

export default function AdminUsers() {
  const [page, setPage] = createSignal(1);

  const [resource] = createResource(page, (p) => getUserList(p));
  const data = () => resource.latest ?? { users: [], totalPages: 1 };

  const month = new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
  });

  return (
    <div class="bg-panel w-full rounded-lg p-5 px-7 flex flex-col">
      <h1 class="text-2xl font-bold mb-4">Users</h1>

      <div class="bg-card rounded-md px-2 py-3 pb-2 overflow-x-auto">
        <table class="w-full border-separate border-spacing-0 text-sm">
          <thead>
            <tr class="text-left font-semibold text-muted-fg *:px-3 *:pb-2.5 *:border-b *:border-accent">
              <th>User</th>
              <th>Email</th>
              <th>Joined</th>
            </tr>
          </thead>

          <tbody class="divide-y divide-accent">
            <For each={data().users}>
              {(user) => (
                <tr class="hover:*:bg-panel *:border-b *:border-b-accent *:px-3 *:py-2.5 [&:last-child>td]:border-b-0 [&:last-child>td:first-child]:rounded-bl-md [&:last-child>td:last-child]:rounded-br-md">
                  <td>
                    <div class="flex gap-2 items-center">
                      <span class="bg-accent rounded-xs size-8 text-sm justify-center items-center flex font-bold">
                        {user.displayName[0].toUpperCase()}
                      </span>

                      <div>
                        <p class="truncate">{user.displayName}</p>
                        <p class="text-muted-fg text-xs truncate">
                          @{user.username}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td>{user.email}</td>

                  <td>{month.format(new Date(user.createdAt))}</td>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </div>

      <div class="flex mt-4">
        <p class="text-muted-fg text-sm mr-2">
          Page {page()} of {data().totalPages}
        </p>

        <div class="ml-auto gap-2 flex">
          <button
            disabled={page() === 1}
            onClick={() => setPage(page() - 1)}
            class="bg-accent rounded-sm px-4 h-9 text-sm font-semibold disabled:opacity-50"
          >
            Previous
          </button>

          <button
            disabled={page() === data().totalPages}
            onClick={() => setPage(page() + 1)}
            class="bg-accent rounded-sm px-4 h-9 text-sm font-semibold disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
