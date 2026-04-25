import { bigint, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

/** A Notion-style page (BlockSuite document). Block tree lives in the
 *  Yjs binary; an HTML render snapshot is also stored for search + preview. */
export const collabPages = pgTable("collab_pages", {
  id: uuid("id").primaryKey(),
  tenantId: uuid("tenant_id").notNull(),
  /** Workspace-scoped slug, used in URLs. */
  slug: text("slug").notNull(),
  title: text("title").notNull().default("Untitled"),
  /** Tree parent — empty for top-level. */
  parentId: uuid("parent_id"),
  createdBy: text("created_by").notNull(),
  status: text("status").notNull().default("active"),
  /** HTML render snapshot — written by editor on save. Fed to search index. */
  htmlAdapter: text("html_adapter").notNull(),
  htmlObjectKey: text("html_object_key").notNull(),
  /** Yjs binary update — source of truth for editing. */
  yjsAdapter: text("yjs_adapter").notNull(),
  yjsObjectKey: text("yjs_object_key").notNull(),
  /** word count, block count, last cursor. */
  summary: jsonb("summary").notNull().default({}),
  htmlSizeBytes: bigint("html_size_bytes", { mode: "number" }).notNull().default(0),
  yjsSizeBytes: bigint("yjs_size_bytes", { mode: "number" }).notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
