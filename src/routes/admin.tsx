import { createFileRoute } from "@tanstack/react-router";
import { AdminPanel } from "@/components/site/admin-panel";
import { getSite } from "@/lib/site/functions";

export const Route = createFileRoute("/admin")({
  loader: () => getSite(),
  head: () => ({
    meta: [{ title: "Panel admin · MitraProNet" }],
  }),
  component: AdminPage,
});

function AdminPage() {
  const data = Route.useLoaderData();
  return <AdminPanel initial={data} />;
}
