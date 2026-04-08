# Infrastructure Pillar (Intent-Dispatcher)

The **Tactical Execution Engine** for the Nirholas monorepo. The `intent-dispatcher` watches the shared data substrate for pure **Intent Values** and executes the corresponding tactical actions (side-effects) via a tactical registry.

---

## 🏛 Tactical Workflow

1.  **Watch**: The dispatcher monitors `data/intents/pending/*.json` files.
2.  **Verify**: The intent is verified (type/target/action validation).
3.  **Execute**: The intent is mapped to its tactical executor (e.g., an MCP client or local SDK).
4.  **Audit**: The processed **Intent + Result** are archived to `data/intents/audit/`.
5.  **Publish**: The result is written to `data/intents/results/*.json` for the UI and Brain to consume.

## 🚀 Existing Capabilities

- **Universal Crypto MCP**: Mapping coingecko, rubic, and wallet connections into tactical actions.
  - Entry Point: `pnpm run dev`

---

## 🛠 Adding a New Capability

To add a new tactical action, register a new executor mapping in `src/run.ts`.
