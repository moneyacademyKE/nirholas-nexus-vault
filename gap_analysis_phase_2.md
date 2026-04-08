# Gap Analysis: Strategic De-complecting (Phase 2)

Applying Rich Hickey's principles (Simplicity, Value, De-complecting) to the Nirholas monorepo.

## 1. UI Pillar: Component Duplication (Zombie Complexity)

### Observation
Identified 50+ duplicate React components across `ui/crypto-dashboard`, `ui/free-crypto-news`, and `ui/bnb-chain-toolkit`. (e.g., `FearGreedGauge`, `TradeTicker`).

### Gap
Complecting multiple user interfaces with identical domain logic. This creates 3x the maintenance overhead and 3x the potential for visual divergence (incidental complexity).

### Recommended Action
Consolidate into a single **Nexus Hub (C2)** survivor. Purge redundant non-web platform folders (`raycast`, `alfred`, `mobile`) to reduce the attack surface.

---

## 2. Brain Pillar: Logic vs. Side-Effects

### Observation
The previous Brain system (`lyra-intel`) was complected with specific tool-calling logic (e.g., direct RPC calls, SDKs).

### Gap
Complecting "Reasoning" (Decision) with "Execution" (Action). This makes auditing, dry-running, and logic-only testing impossible without triggering side-effects.

### Recommended Action
De-complect via the **"Instruction as Value"** pattern. The Brain MUST only emit pure JSON `Intent` values to a shared folder.

---

## 3. Infrastructure Pillar: Tool Registration

### Observation
UCM (`universal-crypto-mcp`) has 20+ specialized modules (coingecko, dexscreener, etc.) that are not yet reachable by the new Intent pattern.

### Gap
A "Contract Gap" between the high-level Brain Intent and the low-level MCP tool registration.

### Recommended Action
Register all UCM modules into the **Tactical Dispatcher**'s value-indexed registry. This allows any language (Python/TS) to request a "symbol price" without knowing which SDK is being used.

---

## 4. Data Pillar: State as Place (PLOP)

### Observation
`ai-agents-library` currently uses static files as "places" for agent state.

### Gap
Place-Oriented Programming (PLOP). Overwriting a file loses the history (context) of the agent's reasoning.

### Recommended Action
Transition to an **Append-only Git-epochal stream**. Each decision is a new record, never an edit to an existing one.
