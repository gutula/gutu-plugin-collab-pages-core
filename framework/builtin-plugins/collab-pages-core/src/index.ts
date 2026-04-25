/** `@plugins/collab-pages-core` — Notion-style collaborative pages built
 *  on BlockSuite (open-source AFFiNE engine). */

export { CollabPageResource } from "./resources/main.resource";
export { collabPagesPolicy } from "./policies/default.policy";
export { createPageAction } from "./actions/default.action";
export { uiSurface } from "./ui/surfaces";
export {
  emptySummary,
  pageHtmlKey,
  pageYjsKey,
  slugify,
  validateCreateInput,
  type PageInput,
  type PageStatus,
  type PageSummary,
} from "./services/main.service";
export { BlockSuitePageAdapter } from "./adapter/blocksuite-adapter";
export { default as manifest } from "../package";

import { getEditorBridge } from "@platform/editor-bridge";
import { BlockSuitePageAdapter } from "./adapter/blocksuite-adapter";

export function register(): void {
  const bridge = getEditorBridge();
  if (!bridge.get("blocksuite-page")) {
    bridge.register(new BlockSuitePageAdapter(), { default: true });
  }
}
