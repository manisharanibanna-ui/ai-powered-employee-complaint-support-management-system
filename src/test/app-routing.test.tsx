import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches routes for complaints list, complaint details, and submit form", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/complaints").at(-1)?.routeId).toBe("/complaints/");
    expect(router.matchRoutes("/complaints/CMP-1001").at(-1)?.routeId).toBe(
      "/complaints/$complaintId",
    );
    expect(router.matchRoutes("/submit").at(-1)?.routeId).toBe("/submit");
  });
});
