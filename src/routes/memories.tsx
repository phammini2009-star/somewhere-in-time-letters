import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/memories")({
  beforeLoad: () => {
    throw redirect({ to: "/voice" });
  },
  component: () => null,
});
