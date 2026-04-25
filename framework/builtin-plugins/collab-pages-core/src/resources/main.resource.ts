import { defineResource } from "@platform/schema";
import { z } from "zod";
import { collabPages } from "../../db/schema";

export const CollabPageResource = defineResource({
  id: "collab.page",
  table: collabPages,
  contract: z.object({
    id: z.string().uuid(),
    tenantId: z.string().uuid(),
    slug: z.string().min(2),
    title: z.string().min(1),
    parentId: z.string().uuid().nullable(),
    createdBy: z.string(),
    status: z.enum(["active", "archived", "template", "deleted"]),
    htmlAdapter: z.string(),
    htmlObjectKey: z.string(),
    yjsAdapter: z.string(),
    yjsObjectKey: z.string(),
    summary: z.record(z.string(), z.unknown()),
    htmlSizeBytes: z.number().int().nonnegative(),
    yjsSizeBytes: z.number().int().nonnegative(),
    createdAt: z.string(),
    updatedAt: z.string(),
  }),
  fields: {
    title: { searchable: true, sortable: true, label: "Title" },
    slug: { searchable: true, label: "Slug" },
    createdBy: { sortable: true, label: "Author" },
    status: { filter: "select", label: "Status" },
    updatedAt: { sortable: true, label: "Updated" },
  },
  admin: { autoCrud: true, defaultColumns: ["title", "slug", "createdBy", "status", "updatedAt"] },
  portal: { enabled: false },
});
