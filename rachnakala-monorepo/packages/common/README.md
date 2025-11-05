# @rachnakala/common

Shared types, API client, hooks, base UI primitives and utilities used across RachnaKala domains.

Key points:

- Core types live in `src/types/*` and are the canonical source of truth for cross-domain entities.
- Only base UI components (visual primitives) live here. Domain-specific views or business logic must live in domain projects.

Quick start (local workspace)

1. From repo root (where `package.json` defines workspaces), run:

```bash
# from /rachnakala-monorepo
npm install
# or pnpm install
```

2. In a consuming package, add a workspace dependency:

```json
"dependencies": {
  "@rachnakala/common": "workspace:packages/common"
}
```

3. Build common and use it in the consuming package:

```bash
# build common
cd packages/common && npm run build
```

Development notes:
- Versioning: breaking changes to types must bump the major version and coordinate across domains.
- Do NOT add domain components (ProductCard, OrderTable) here.
