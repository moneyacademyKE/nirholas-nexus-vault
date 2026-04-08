# Architecture Patterns: Nirholas Ecosystem

## 1. The MCP Server Pattern
Standardized structure for AI-to-Tool bridging:
- **Hickey Compliance**: High (De-complects the tool execution from the agent logic).
- **Pattern**: `dist/index.js` (STDIO) vs `src/http.ts` (SSE/HTTP).

## 2. Multi-Transport Strategy
- **SSE (Server-Sent Events)**: For web-based integrations.
- **HTTP**: For standard API calls.
- **STDIO**: For CLI/Local agent use (default MCP behavior).

## 3. X402 Payment Loop
Integration of `x402-deploy` and `@x402/core` for:
- Pay-per-tool execution.
- Credentialed access to premium agentic skills.

## 4. Subtree/Nexus Management
- **Nexus**: `universal-crypto-mcp` acts as a monorepo for dozens of specialized packages.
- **Subtrees**: Frequent use of git subtrees to maintain synchronization between individual tools and the nexus.

## 5. Agentic "Skills"
Separation of **Logic** (the tool execution) from **Capability** (the tool definition).
- **Hickey Compliance**: Moderate (Allows for reuse by composing skills).

## 6. Decentralized Git (Gitlawb)
Identity-over-Platform strategy for repository management:
- **Hickey Compliance**: High (De-complects source control from centralized SaaS providers).
- **Pattern**: Use `did:key` for immutable, verifiable identity and decentralized transport.

## 7. Privacy-Preserving Agent
Strategy for safe use of agentic tools in restricted environments:
- **Inert Side-Effects**: Swapping telemetry/analytics sinks for no-ops during build.
- **Hickey Compliance**: High (De-complects "Event Logging" from "Telemetry Export").

## 8. Model-Agnostic Agent Loop (Provider Shim)
De-complecting reasoning logic from specific LLM vendors:
- **Standardized Interface**: Using OpenAI-compatible shims to redirect agentic tool-use to any model (GPT-4o, Llama, Gemini).
- **Hickey Compliance**: High (Separates the "What" - reasoning/tools - from the "How" - text completion).

## 9. Git-as-Database (Epochal Memory)
Treating repository history as an immutable timeline of agent state:
- **Snapshots as Values**: Each commit represents a discrete "Generation" or "State" of the agent's brain.
- **Hickey Compliance**: High (Implements the Epochal Time Model perfectly using external version control).

## 10. Autonomous Agent Engine (Actor)
The active reasoning core that orchestrates tools and memory:
- **Resilient Strategy**: Implementing fallbacks (e.g., Binance → Kraken) at the tactical layer.
- **Hickey Compliance**: High (De-complects "Strategy" from "Tool Availability").

## 11. Null Implementation Substitution (Simplicity Lock)
Strategy for disabling complected side-effects without destructive code removal:
- **Implementation**: Instead of "stripping" code, provide a `Null` version (e.g., `NullTelemetry`, `IdentityFilter`) that satisfies the interface but does nothing.
- **Hickey Compliance**: High (De-complects "Telemetry Export" from "Event Logging" by providing a no-op side-effect handler).

## 12. Duck-Typed Shim (Interface Decoupling)
Standardized pattern for model agnosticism:
- **Implementation**: Create a wrapper that mimics a proprietary SDK but routes to a standardized back-end (e.g. OpenAI Chat Completions).
- **Hickey Compliance**: High (Separates the "API Surface" from the "Implementation Detail" without requiring changes to the caller).

## 13. Instruction as Value (Intent Decoupling)
The core of the "Agentic Strategy" layer:
- **Pattern**: Agents do not directly call tools. Instead, they emit **Intent Values** (e.g., `{ action: "swap", from: "ETH", to: "USDC" }`).
- **Execution**: A separate **Dispatcher** or **Executor** converts this intent into specific MCP tool-calls (e.g., finding the best DEX on the specific chain).
- **Hickey Compliance**: High (De-complects "What" - the strategy - from "How" - the tactical implementation).

## 15. The "Nexus" Monorepo Pattern
Consolidating dozens of specialized repositories:
- **Pattern**: `universal-crypto-mcp` acts as a central hub (Nexus) for dozens of sub-packages, combined with git subtrees for modularity.
- **Hickey Compliance**: High (Simplifies the discovery and deployment of tools while maintaining modularity).

## 16. The 7-Pillar Matrix Pattern
Formalizing the "Functional Role" over the "Implementation Detail":
- **Pattern**: Categorizing every repository into a specific pillar (Reasoning, Tools, Toolkits, Vision, C2, Ops, Economy).
- **Benefit**: Provides a "Mental Model" for developers to understand the "What" before the "How".
- **Hickey Compliance**: High (De-complects the organization of the codebase from the specifics of any single repo).

## 18. The "Nexus" Monorepo Strategy
Replacing 43 fragmented repos with 1-3 consolidated workspaces:
- **Hickey Compliance**: High (De-complects "Distribution Unit" from "Development Unit").
- **Implementation**: Using `pnpm workspaces` or `turbo` to manage multiple pillars in a single repo while maintaining individual package boundaries.

## 20. The "Nexus" De-complecter Pattern
- **Pattern**: Extracting sub-modules from a massive monolithic tool (e.g. `universal-crypto-mcp`) into specialized toolkits (P3).
- **Hickey Compliance**: High (Reduces "Substrate Complexity").

## 21. Unified Observability Core
- **Pattern**: Consolidating multiple monitoring tools into a single event-driven dashboard.
- **Hickey Compliance**: High (Reduces "Redundant Complexity").

## 22. The Deprecated Graveyard Pattern
- **Pattern**: Moving all fragmented, non-primary scripts and sub-repos into a `deprecated/` directory rather than simply deleting them or leaving them in the root.
- **Hickey Compliance**: High (Solves the "Incidental Complexity" of sifting through artifacts without losing historical references). Keeps the root namespace pristine, matching the strict 7-Pillar system.

## 23. Domain Normalization Across Pillars
- **Pattern**: Forcing any multi-faceted project (like `bnb-chain-toolkit`) to yield its separate facets to the correct physical workspaces (React app to `ui/`, raw skills to `data/`, executable backends to `tools/`). 
- **Hickey Compliance**: High (Solves conceptual complecting). Repositories named "toolkits" must only contain backend integrations, not rich interfaces. Re-naming overlapping components (`binance-cex-mcp` vs `bnbchain-mcp`) forces exact boundaries between Centralized and Decentralized contexts.

## 24. Toxic Isolation (The Copy-Paste Vendor Bug)
- **Pattern**: A monolithic repository containing 25+ domain features was "extracted" into a smaller repo simply by copying the entire directory structure and renaming the top folder, carrying over 16+ completely dead/unused `src/vendors/*` files.
- **Hickey Compliance**: Low (Introduces severe mental overhead and hidden coupling). Sub-toolkits must be instantiated natively from the ground up, moving *only* the specific vendor code (`vendors/solana`) and intentionally reconstructing the `package.json` to only support those explicit dependencies.

## 25. Extricating Embedded Toolkits
- **Pattern**: Removing internal bindings/APIs (like an internal `mcp-server/` folder) from core operational Python brains (`lyra-intel`), migrating them to the general `tools/` pillar as standalone nodes.
- **Hickey Compliance**: High (Solves the "Who, What, When, Where" complecting). It forces the AI intelligence layer to rely strictly on externalized Tools rather than internal tightly-coupled scripts.

## 26. Taxonomic Boundary Verification
- **Pattern**: Relocating functionally misaligned packages out of "dumping ground" folders (e.g. moving UI applications out of `infra/`, moving JSON databases out of `infra/`).
- **Hickey Compliance**: High (Solves "Incidental Complexity"). When every package strictly asserts its function based on its parent root folder, developers never have to guess "where does the SaaS application live?". 

## 27. Root Build Context (Native LLM indexing)
- **Pattern**: Removing reliance on robust monolithic extraction products to map localized workspaces, and instead placing a pristine `scripts/build-context.js` file at the root.
- **Hickey Compliance**: High (Enforces Simplicity). A monorepo must be fully self-describing through pure functions, directly reading its own active structure to construct `llms.txt` while actively avoiding non-functional logic (`deprecated/`).

## 28. The "Instruction as Value" Dispatcher Pattern
- **Pattern**: Decoupling the output of Reasoning Agents (Brains) from execution. Instead of executing direct side effects or RPC calls, Brains emit pure `Intent` data structures (`{ target, action, parameters }`). A separate `intent-dispatcher` mapping handles tactical execution and retry policies.
- **Hickey Compliance**: High (De-complects Strategy from Tactics). By returning pure actions, Brain logic can be completely dry-run, audited, and isolated from network transport protocols.

## 29. Immutable Value Stream Architecture
- **Pattern**: Replacing in-place UI state mutations (e.g. `setPrice(newPrice)`) with a bounded, append-only array of `Fact` objects (`{ entityId, value, epoch }`). The active UI is just a projected fold/reduce of the current memory horizon.
- **Hickey Compliance**: High (De-complects Identity from State). Moving away from Place-Oriented Programming (PLOP) means the system preserves an epochal history of facts rather than immediately destroying old data.

## 30. Surgical Purge of Inherited Bulk
- **Pattern**: When consolidating repositories into a monorepo, prior merge operations often carry over entire parent directories (`vendor/`, `packages/*/packages/`, embedded `mcp-servers/` inside UI packages). These must be actively hunted and deleted — not just ignored.
- **Hickey Compliance**: High (Eliminates Incidental Physical Complexity). A tool's `vendor/` directory containing 1.8GB of auth, charts, database, and simulation code it never calls is the physical equivalent of complecting. The workspace glob (`pnpm-workspace.yaml`) must never include `deprecated/*` — dead code that participates in build resolution is "Zombie Complexity".

## 31. The Complexity-vs-Utility Audit Protocol
- **Pattern**: Periodically score every module on two axes — Complexity (deps, size, file count, build surface) and Utility (domain clarity, uniqueness, production readiness). Modules scoring High Complexity + Low Utility are immediate deprecation candidates. Modules sharing identical package names are domain fractures that must be resolved by picking one survivor.
- **Hickey Compliance**: High (Enforces Simplicity as an ongoing discipline). Simplicity isn't a one-time refactoring — it's a recurring audit that prevents the natural accretion of incidental complexity.

## 32. The Fetcher-Presenter Interface
- **Pattern**: Decouple transport (HTTP/RPC) from presentation (MCP Content) using pure functional wrappers.
- **Domain-Schema Separation**: Domain models (math/logic) must remain independent of external API schemas (e.g., CoinGecko/Rubic).
- **Zombie Logic Purge**: Surgical removal of imports and calls to missing/extracted modules is the most 'Simple' (Hickey) way to stabilize aggregate servers.
- **Hickey Compliance**: High (Separates the "Retrieval of Facts" from the "Presentation of Content").

## 33. Domain-Schema Separation
- **Pattern**: Tool definitions (name, description, Zod schema) must be stored as **Data Values** (e.g., in a `tools.json` or config object) separate from the implementation functions.
- **Benefit**: Allows the system to announce capabilities to the AI client without necessarily loading the implementation logic until execution.
- **Hickey Compliance**: High (De-complects "The Interface" from "The Implementation").

## 29. The "Stateless Bridge" Pattern
- **Problem**: Tools becoming complex backend services.
- **Solution**: Enforce a strict policy: If it's not a `Fetcher`, `Presenter`, or `ToolRegistry`, it doesn't belong in the `tools/` pillar.
- **Hickey Compliance**: High (De-complects Capability from Service).

## 30. Value-Based State Evolution
- **Problem**: Internal class state making logic hard to test or trace.
- **Solution**: Use `evolveState(current, delta)` pure functions and pass state as a value.
- **Hickey Compliance**: High (Data over Objects).
## 31. The Throttled Observer Pattern
- **Pattern**: Decorate high-frequency side-effect handlers (like API fetchers during build) with a throttled logger. 
- **Benefit**: De-complects the "Occurrence of an Error" from the "Spamming of the Log-stream".
- **Hickey Compliance**: High (Maintains high-signal observability).

## 32. Capability-Type Alignment
- **Pattern**: When configuring dynamic systems (like MCP servers), ensure the "Capability Intent" (config object) strictly matches the "Substrate Reality" (the SDK's types).
- **Benefit**: Prevents "Identity-Type Mismatches" that break compile-time verification.
- **Hickey Compliance**: High (De-complects Intent from Capability).

## 33. Isolated Island Resolution
- **Pattern**: Nested projects with independent lockfiles must be treated as "Isolated Islands". The "Holistic Build" must explicitly trigger the "Local Resolution" (pnpm install) of these islands.
- **Benefit**: Ensures tool availability (`tsup`, `tsc`) across fragmented dependency graphs.
- **Hickey Compliance**: High (Explicitly manages the "Island Complexity").

## 34. Type Shunting (JSX Mitigation)
- **Pattern**: When a third-party library has types that are incompatible with the host's strict JSX element requirements (e.g. React 18 vs old `react-syntax-highlighter`), use a "Type Shunt" (`@ts-ignore` or `as any`).
- **Benefit**: De-complects the application's build stability from the library's internal type maintenance status.
- **Hickey Compliance**: High (Solves the "Impedance Mismatch" via isolation).

## 35. Build-Phase Ingestion Fallback (Static Generation Resilience)
- **Pattern**: For large-scale static generation (8,000+ pages), implement an "IS_BUILD" check in the data-fetching layer to return safe fallback values upon hitting API rate limits.
- **Benefit**: Ensures the build process (the logic) can proceed even when external APIs (the environment) are temporarily unavailable or throttled.
- **Hickey Compliance**: High (De-complects Build Success from Temporal External Availability).

## 36. Pre-Build Snapshotting
- **Pattern**: A dedicated pre-fetch script (`pnpm fetch:market-data`) that populates a persistent snapshot (`market-snapshot.json`) which is then loaded into the app's cache during the `next build` phase.
- **Benefit**: Ensures that the build has high-fidelity data without hitting rate limits during the page-generation process.
- **Hickey Compliance**: High (De-complects "Data Acquisition" from "Build Execution").
