/** Pure helpers for collab pages (BlockSuite-powered Notion-style pages). */

export type PageStatus = "active" | "archived" | "template" | "deleted";

export interface PageInput {
  pageId: string;
  tenantId: string;
  slug: string;
  title: string;
  parentId?: string;
  createdBy: string;
  status: PageStatus;
}

export interface PageSummary {
  blockCount: number;
  wordCount: number;
  lastSavedBy?: string;
  lastRevisionId?: string;
  childCount?: number;
}

const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,254}[a-z0-9]$/;

export function pageHtmlKey(tenantId: string, pageId: string): string {
  return `tenants/${tenantId}/pages/${pageId.slice(0, 2)}/${pageId.slice(2, 4)}/${pageId}.html`;
}

export function pageYjsKey(tenantId: string, pageId: string): string {
  return `tenants/${tenantId}/pages/${pageId.slice(0, 2)}/${pageId.slice(2, 4)}/${pageId}.yjs`;
}

export function emptySummary(): PageSummary {
  return { blockCount: 1, wordCount: 0 };
}

export function validateCreateInput(i: PageInput): string | null {
  if (i.title.length === 0 || i.title.length > 256) return "title must be 1–256 characters";
  if (!SLUG_RE.test(i.slug)) return "slug must be 2–256 chars, lowercase, [a-z0-9-]";
  return null;
}

/** Generate a slug from a title, conservatively. */
export function slugify(title: string): string {
  const base = title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 256);
  return base || "untitled";
}
