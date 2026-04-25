import { describe, expect, it } from "bun:test";
import {
  emptySummary,
  pageHtmlKey,
  pageYjsKey,
  slugify,
  validateCreateInput,
} from "../../src/services/main.service";

describe("collab-pages service", () => {
  it("derives keys", () => {
    expect(pageHtmlKey("t1", "abcdef12-3456-7890-abcd-ef1234567890")).toBe(
      "tenants/t1/pages/ab/cd/abcdef12-3456-7890-abcd-ef1234567890.html",
    );
    expect(pageYjsKey("t1", "abcdef12-3456-7890-abcd-ef1234567890").endsWith(".yjs")).toBe(true);
  });
  it("slugifies titles", () => {
    expect(slugify("Hello World")).toBe("hello-world");
    expect(slugify("Café 2026 — Strategy")).toBe("cafe-2026-strategy");
    expect(slugify("")).toBe("untitled");
  });
  it("validates inputs", () => {
    const base = {
      pageId: "11111111-1111-1111-1111-111111111111",
      tenantId: "t",
      slug: "ok-slug",
      title: "ok",
      createdBy: "x@y",
      status: "active" as const,
    };
    expect(validateCreateInput(base)).toBeNull();
    expect(validateCreateInput({ ...base, title: "" })).toMatch(/title/);
    expect(validateCreateInput({ ...base, slug: "Bad SLUG" })).toMatch(/slug/);
  });
  it("default summary", () => {
    expect(emptySummary().blockCount).toBe(1);
  });
});
