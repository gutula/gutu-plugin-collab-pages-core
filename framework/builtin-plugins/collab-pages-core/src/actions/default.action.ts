import { defineAction } from "@platform/schema";
import { z } from "zod";
import {
  emptySummary,
  pageHtmlKey,
  pageYjsKey,
  slugify,
  validateCreateInput,
  type PageInput,
} from "../services/main.service";

export const createPageAction = defineAction({
  id: "collab.page.create",
  input: z.object({
    pageId: z.string().uuid(),
    tenantId: z.string().uuid(),
    title: z.string().min(1),
    slug: z.string().optional(),
    parentId: z.string().uuid().optional(),
    createdBy: z.string().min(1),
    status: z.enum(["active", "archived", "template", "deleted"]).default("active"),
  }),
  output: z.object({
    ok: z.literal(true),
    title: z.string(),
    slug: z.string(),
    htmlObjectKey: z.string(),
    yjsObjectKey: z.string(),
    summary: z.object({ blockCount: z.number(), wordCount: z.number() }),
  }),
  permission: "collab.page.create",
  idempotent: true,
  audit: true,
  handler: ({ input }) => {
    const slug = input.slug?.length ? input.slug : slugify(input.title);
    const candidate: PageInput = {
      pageId: input.pageId,
      tenantId: input.tenantId,
      slug,
      title: input.title,
      ...(input.parentId !== undefined && { parentId: input.parentId }),
      createdBy: input.createdBy,
      status: input.status,
    };
    const err = validateCreateInput(candidate);
    if (err) throw new Error(err);
    return {
      ok: true,
      title: candidate.title,
      slug: candidate.slug,
      htmlObjectKey: pageHtmlKey(candidate.tenantId, candidate.pageId),
      yjsObjectKey: pageYjsKey(candidate.tenantId, candidate.pageId),
      summary: emptySummary(),
    } as const;
  },
});
