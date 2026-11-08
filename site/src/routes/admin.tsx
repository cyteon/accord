import { RouteDefinition, RouteSectionProps } from "@solidjs/router";
import AdminSidebar from "~/components/AdminSidebar";
import { requireAdminQ } from "~/lib/api/auth";

export const route = {
  preload: () => requireAdminQ(),
} satisfies RouteDefinition;

export default function AdminLayout(props: RouteSectionProps) {
  return (
    <div class="flex p-2.5 gap-2.5 h-screen">
      <AdminSidebar />
      {props.children}
    </div>
  );
}
