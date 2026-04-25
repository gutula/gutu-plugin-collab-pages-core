import { definePolicy } from "@platform/permissions";
export const collabPagesPolicy = definePolicy({
  id: "collab-pages-core.default",
  rules: [
    { permission: "collab.page.read", allowIf: ["role:admin", "role:operator", "role:member"] },
    { permission: "collab.page.create", allowIf: ["role:admin", "role:operator", "role:member"], audit: true },
    { permission: "collab.page.update", allowIf: ["role:admin", "role:operator", "role:member"] },
    { permission: "collab.page.delete", allowIf: ["role:admin", "role:operator"], requireReason: true, audit: true },
    { permission: "collab.page.publish", allowIf: ["role:admin", "role:operator"], audit: true },
  ],
});
