# Collaborative Pages (BlockSuite)

<p align="center">
  <img src="./docs/assets/gutu-mascot.png" alt="Gutu mascot" width="220" />
</p>

Notion-style block-based pages — paragraphs, headings, lists, tables, code, callouts, LaTeX, images, attachments, embedded databases. BlockSuite engine, realtime collab.

![Maturity: Scaffolded](https://img.shields.io/badge/Maturity-Scaffolded-6b7280) ![Verification: Build+Typecheck+Lint+Test](https://img.shields.io/badge/Verification-Build%2BTypecheck%2BLint%2BTest-6b7280) ![DB: postgres+sqlite](https://img.shields.io/badge/DB-postgres%2Bsqlite-2563eb) ![Integration Model: Actions+Resources+UI](https://img.shields.io/badge/Integration%20Model-Actions%2BResources%2BUI-6b7280)

## Part Of The Gutu Stack

| Aspect | Value |
| --- | --- |
| Repo kind | First-party plugin |
| Domain group | Content and Experience |
| Default category | Content & Experience / Office Productivity |
| Primary focus | collaborative pages, block editor records, realtime authoring |
| Best when | You need a governed domain boundary with explicit contracts and independent release cadence. |
| Composes through | Actions+Resources+UI |

- Gutu keeps plugins as independent repos with manifest-governed boundaries, compatibility channels, and verification lanes instead of hiding everything behind one giant mutable codebase.
- This plugin is meant to compose through explicit actions, resources, jobs, workflows, and runtime envelopes, not through undocumented hook chains.

## What It Does Now

Owns collaborative block-page records and realtime authoring surfaces so teams can use rich pages without coupling editors directly to storage, files, or auth internals.

- Exports 1 governed action: `collab.page.create`.
- Owns 1 resource contract: `collab.page`.
- Registers a bounded UI surface that can be hosted by the surrounding admin or portal shell.
- Defines a durable data schema contract even though no explicit SQL helper module is exported.

## Maturity

**Maturity Tier:** `Scaffolded`

This tier is justified because unit coverage exists.

## Verified Capability Summary

- Domain group: **Content and Experience**
- Default category: **Content & Experience / Office Productivity**
- Verification surface: **Build+Typecheck+Lint+Test**
- Tests discovered: **1** total files across unit, contract lanes
- Integration model: **Actions+Resources+UI**
- Database support: **postgres + sqlite**

## Dependency And Compatibility Summary

| Field | Value |
| --- | --- |
| Package | `@plugins/collab-pages-core` |
| Manifest ID | `collab-pages-core` |
| Repo | [gutu-plugin-collab-pages-core](https://github.com/gutula/gutu-plugin-collab-pages-core) |
| Depends On | `auth-core`, `org-tenant-core`, `role-policy-core`, `audit-core`, `files-core`, `storage-core` |
| Recommended Plugins | None |
| Capability Enhancing | None |
| Integration Only | None |
| Suggested Packs | None |
| Standalone Supported | Yes |
| Requested Capabilities | `ui.register.workspace`, `api.rest.mount`, `data.write.collab` |
| Provided Capabilities | `collab.page` |
| Runtime | bun>=1.3.12 |
| Database | postgres, sqlite |
| Integration Model | Actions+Resources+UI |

## Installation Guidance

- Required plugins: `auth-core`, `org-tenant-core`, `role-policy-core`, `audit-core`, `files-core`, `storage-core`
- Recommended plugins: none
- Capability-enhancing plugins: none
- Integration-only plugins: none
- Suggested packs: none
- Standalone supported: yes


## Capability Matrix

| Surface | Count | Details |
| --- | --- | --- |
| Actions | 1 | `collab.page.create` |
| Resources | 1 | `collab.page` |
| Jobs | 0 | No job catalog exported |
| Workflows | 0 | No workflow catalog exported |
| UI | Present | base UI surface |
| Owned Entities | 0 | No explicit domain catalog yet |
| Reports | 0 | No explicit report catalog yet |
| Exception Queues | 0 | No explicit exception queues yet |
| Operational Scenarios | 0 | No explicit operational scenario matrix yet |
| Settings Surfaces | 0 | No explicit settings surface catalog yet |
| ERPNext Refs | 0 | No direct ERPNext reference mapping declared |

## Quick Start For Integrators

Use this repo inside a **compatible Gutu workspace** or the **ecosystem certification workspace** so its `workspace:*` dependencies resolve honestly.

```bash
# from a compatible workspace that already includes this plugin's dependency graph
bun install
bun run build
bun run test
bun run docs:check
```

```ts
import { manifest, createPageAction, CollabPageResource, uiSurface } from "@plugins/collab-pages-core";

console.log(manifest.id);
console.log(createPageAction.id);
console.log(CollabPageResource.id);
```

Use the root repo scripts for day-to-day work **after the workspace is bootstrapped**, or run the nested package directly from `framework/builtin-plugins/collab-pages-core` if you need lower-level control.

## Current Test Coverage

- Root verification scripts: `bun run build`, `bun run typecheck`, `bun run lint`, `bun run test`, `bun run test:unit`, `bun run docs:check`
- Unit files: 1
- Contracts files: 0
- Integration files: 0
- Migrations files: 0

## Known Boundaries And Non-Goals

- Not a monolithic website builder or headless-CMS replacement beyond the specific content surfaces exported here.
- Not a generic front-end framework; UI behavior remains bounded to the plugin’s declared resources and surfaces.
- Cross-plugin composition should use Gutu command, event, job, and workflow primitives. This repo should not be documented as exposing a generic WordPress-style hook system unless one is explicitly exported.

## Recommended Next Milestones

- Deepen page versioning, permission diagnostics, and recovery flows as collaborative pages become durable business records.
- Clarify storage and file-attachment lifecycle guidance once embedded databases and rich media leave the baseline editor surface.
- Deepen publishing, review, search, or portal flows where current resources and actions already suggest the next stable step.
- Add richer admin and operator guidance once the domain lifecycle hardens.
- Add targeted integration coverage once the current lifecycle path is stable enough to benefit from end-to-end assertions.
- Add explicit migration or rollback coverage if this domain becomes more operationally sensitive.
- Promote important downstream reactions into explicit commands, jobs, or workflow steps instead of relying on implicit coupling.
- Broaden the admin entry surface only if operators need more than the current embedded view or resource listing.

## More Docs

See [DEVELOPER.md](./DEVELOPER.md), [TODO.md](./TODO.md), [SECURITY.md](./SECURITY.md), [CONTRIBUTING.md](./CONTRIBUTING.md). The internal domain sources used to build those docs live under:

- `plugins/gutu-plugin-collab-pages-core/framework/builtin-plugins/collab-pages-core/docs/AGENT_CONTEXT.md`
- `plugins/gutu-plugin-collab-pages-core/framework/builtin-plugins/collab-pages-core/docs/BUSINESS_RULES.md`
- `plugins/gutu-plugin-collab-pages-core/framework/builtin-plugins/collab-pages-core/docs/EDGE_CASES.md`
- `plugins/gutu-plugin-collab-pages-core/framework/builtin-plugins/collab-pages-core/docs/FLOWS.md`
- `plugins/gutu-plugin-collab-pages-core/framework/builtin-plugins/collab-pages-core/docs/GLOSSARY.md`
- `plugins/gutu-plugin-collab-pages-core/framework/builtin-plugins/collab-pages-core/docs/MANDATORY_STEPS.md`
