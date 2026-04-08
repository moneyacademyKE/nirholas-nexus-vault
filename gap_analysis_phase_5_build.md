# Gap Analysis: Build Hardening (Phase 5)

Applying Rich Hickey's principles of **Simplicity** and **De-complecting** to the current monorepo build failures.

## 1. Structural Rot: Dead Code References
### Observation
The `@nirholas/universal-crypto-mcp` package fails to build because `lib.ts` attempts to export a non-existent `tool-marketplace` module.
### Gap: "Zombie" Exports
This is a classic case of **Complecting Identity with Existence**. The code claims an identity (`registerToolMarketplace`) for a module that no longer exists physically. This "Structural Rot" breaks the build graph.
### Recommended Action
- **Surgical Amputation**: Remove all references to `tool-marketplace` and `RevenueSplitter` from `lib.ts`. Keep the API surface clean by only exporting what actually exists.

## 2. Temporal Complecting: Rate Limits & Side Effects
### Observation
The `nirholas-nexus-c2` build generates 8,667 static pages, hitting the CoinGecko API for each. This causes 429 Rate Limit errors.
### Gap: Complecting Build with External State
The build process is "braided" with the external API's availability and rate limits. The **Build Success** (logical) is complected with **External API Throttling** (temporal/physical).
### Recommended Action
- **De-complect via Fallbacks**: Implement a `Value-based Fallback` pattern. If the API returns a 429, return the last known "Good Value" (if cached) or a "Stable Empty Value" instead of throwing an error. This allows the build (the logic) to proceed even when the external world (the side effect) is unstable.
- **Data as Value**: Pre-fetch bulk data once at the start of the build and pass it to the page generation workers as an immutable value.

## 3. Configuration Braid: MCP Server Setup
### Observation
`lyra-intel-mcp` fails because of an invalid `notifications` property in the server constructor.
### Gap: Complecting Configuration with Implementation
The configuration object is attempting to use properties that the current SDK version does not support or recognize. This complects the **Intent** (wanting notifications) with the **Capability** (what the SDK actually does).
### Recommended Action
- **Align with Substrate**: Remove the unsupported configuration property. Use a data-driven approach to server initialization that matches the SDK's schema.

## 4. Environment Fragmenting: Missing Sub-monorepo Dependencies
### Observation
`github-to-mcp-monorepo` fails because `tsup` is missing in its internal workspace.
### Gap: Fragmented Dependency Resolution
The sub-monorepo's dependency graph is not correctly "folded" into the root monorepo's resolution.
### Recommended Action
- **Unified Resolution**: Ensure all build tools are either in the root `devDependencies` or correctly installed within the sub-workspace.

---
**Status**: These findings have been incorporated into the [Implementation Plan](file:///Users/moe/.gemini/antigravity/brain/1d21747c-a8f6-4aae-aeec-aa3b011ae5ad/implementation_plan.md).
