# Nirholas Architectural Ledger

This document formalizes the **Rich Hickey Strategy** behind the Nirholas monorepo. It serves as the authoritative guide for de-complecting agentic reasoning from infrastructure execution.

## 🏛 The 6 Pillar Categorical Taxonomy

The architecture is divided into 6 distinct pillars to ensure zero complecting between domain logic and side-effect implementation.

1.  **Intelligence (Reasoning)**: Python-based strategic loops. They produce **Intents** (Values) but are prohibited from executing tools directly.
2.  **Infrastructure (Execution)**: Node.js-based tactical dispatchers. They watch the substrate and execute **Actions** based on intents.
3.  **Toolkits (Capabilities)**: Model Context Protocol (MCP) servers providing specialized domain access.
4.  **Data/Memory (Substrate)**: A filesystem-based immutable fact stream. The only "Place" where state exists.
5.  **Command & Control (Projection)**: Next.js UI hubs. They project the substrate into high-fidelity views for human operators.
6.  **Operations (Manifests)**: Declarative deployment and orchestration logic.

---

## 🛠 Key Principles (The Hickey Standard)

### 1. Instruction as Value
Intents are not "Function Calls"; they are **Values**. The Brain emits a JSON representation of what it wants to happen. This de-complects the *Reasoning* (Strategy) from the *Language* (Python vs TS) and the *Transport* (Direct call vs Webhook).

### 2. Substrate-Native Observation
UI components have **Zero Side-Effects**. Instead of "Fetching" data (complecting UI with Retrieval), the components "Observe" the substrate. This ensures that the human C2 and the AI Agent always share a single **Represented Reality**.

### 3. De-complecting Identity from Value
Following the **Epochal Time Model**, we treat market data as an append-only stream of facts. We don't "Update the Price"; we append a new "Fact" about the price. State is a pure function of this stream.

---

## 📂 Substrate Schema (data/intents/)

The substrate uses atomic JSON files to bridge languages:

- `pending/*.json`: Atomic Intent values pending tactical execution.
- `results/*.json`: The most recent successful outcomes of tactical actions.
- `audit/*.json`: A persistent archive of `Intent + Result` pairs for strategic observability.

## 🚫 Deprecated / Incidental Complexity
As of Phase 4, the **Economy Pillar (x402)** has been purged. Reasoning cost-constraints were identified as a source of incidental complexity that complected the early-stage strategic flow.
