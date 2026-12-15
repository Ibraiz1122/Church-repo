import { describe, expect, it } from "vitest";

import { contactContent } from "@/data/site";

describe("church contact address", () => {
  it("uses a United States location instead of Pakistan", () => {
    expect(contactContent.address).toContain("United States");
    expect(contactContent.address).not.toContain("Pakistan");
  });
});
