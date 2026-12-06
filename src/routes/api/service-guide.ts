import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/api/service-guide")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { handleServiceGuide } = await import("@/lib/service-guide.server");
        return handleServiceGuide(request);
      },
    },
  },
});
