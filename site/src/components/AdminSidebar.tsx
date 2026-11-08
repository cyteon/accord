import { useLocation } from "@solidjs/router";
import { requireUserQ } from "~/lib/api/auth";
import AdminComponent from "./AdminComponent";
import {
  ChevronLeft,
  DatabaseCog,
  Home,
  LayoutDashboard,
  Plus,
  Users,
} from "lucide-solid";

export default function AdminSidebar() {
  const location = useLocation();

  return (
    <aside class="bg-card w-64 rounded-lg p-2 flex flex-col gap-1">
      <a
        href="/admin"
        class={`flex gap-3 px-3 h-9.5 items-center rounded-sm ${location.pathname === "/admin" && "bg-accent"} hover:bg-panel`}
      >
        <LayoutDashboard class="size-5 my-auto" /> Overview
      </a>

      <a
        href="/admin/users"
        class={`flex gap-3 px-3 h-9.5 items-center rounded-sm ${location.pathname === "/admin/users" && "bg-accent"} hover:bg-panel`}
      >
        <Users class="size-5 my-auto" /> Users
      </a>

      <a
        href="/app"
        class="flex gap-3 px-3 h-9.5 items-center rounded-sm hover:bg-panel mt-auto text-muted-fg"
      >
        <ChevronLeft class="size-5 my-auto" /> Back to Accord
      </a>
    </aside>
  );
}
