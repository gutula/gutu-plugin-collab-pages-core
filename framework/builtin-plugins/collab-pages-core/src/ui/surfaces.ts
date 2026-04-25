import { defineUiSurface } from "@platform/ui-shell";
import { CollabPagesAdminPage } from "./admin/main.page";
export const uiSurface = defineUiSurface({
  embeddedPages: [{ shell: "admin", route: "/admin/collab-pages", component: CollabPagesAdminPage, permission: "collab.page.read" }],
  widgets: [],
});
