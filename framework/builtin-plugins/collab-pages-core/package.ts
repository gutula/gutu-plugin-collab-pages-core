import { definePackage } from "@platform/kernel";
export default definePackage({
  id: "collab-pages-core",
  kind: "app",
  version: "0.1.0",
  displayName: "Collaborative Pages (BlockSuite)",
  defaultCategory: { id: "content_experience", label: "Content & Experience", subcategoryId: "office_productivity", subcategoryLabel: "Office Productivity" },
  description:
    "Notion-style block-based pages — paragraphs, headings, lists, tables, code, callouts, LaTeX, images, attachments, embedded databases. BlockSuite engine, realtime collab.",
  extends: [],
  dependsOn: ["auth-core", "org-tenant-core", "role-policy-core", "audit-core", "files-core", "storage-core"],
  optionalWith: ["collab-realtime"],
  conflictsWith: [],
  providesCapabilities: ["collab.page"],
  requestedCapabilities: ["ui.register.workspace", "api.rest.mount", "data.write.collab"],
  ownsData: ["collab.page"],
  extendsData: [],
  slotClaims: [],
  trustTier: "first-party",
  reviewTier: "R1",
  isolationProfile: "same-process-trusted",
  compatibility: { framework: "^0.1.0", runtime: "bun>=1.3.12", db: ["postgres", "sqlite"] },
});
