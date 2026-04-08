# Monorepo Strategy Proposals: Nirholas Ecosystem

This document presents three structural paths for consolidating the 43 fragmented repositories into a simpler, more manageable architecture using Monorepo principles.

## 1. The Unified "Nirholas" (1 Monorepo)

**Concept**: A single source of truth for all 7 architectural pillars.

| Pros | Cons |
| :--- | :--- |
| **Atomic Commits**: Sync logic, tools, and data in one PR. | **Scale**: Git repository size can become large. |
| **Shared Tooling**: One CI/CD pipeline, one package manager config. | **Noise**: High volume of commits across unrelated pillars. |
| **Pillar Liquidity**: Easy to move tools between P2 and P3. | **Blast Radius**: Build failures block the entire ecosystem. |

---

## 2. The "Strategy vs. Capability" (2 Monorepos)

**Concept**: De-complecting "How we think" from "What we can do".

### Repo A: `Brains & Control` (Strategy)
- **Pillars**: P1 (Reasoning), P5 (C2), P6 (Ops).
- **Core Unit**: Logic and Management.

### Repo B: `Tools & Infrastructure` (Capability)
- **Pillars**: P2 (MCP), P3 (Toolkits), P4 (Data), P7 (Economy).
- **Core Unit**: The "Hands" of the agent.

| Pros | Cons |
| :--- | :--- |
| **Independence**: Update data feeds without impacting reasoning logic. | **Interface Drift**: Changes in tools require cross-repo sync with brains. |
| **Focus**: Separate team/agent focus (Thinking vs. Tooling). | **Multi-Repo Overhead**: Still managing two separate lifecycles. |

---

## 3. The "Triad" Architecture (3 Monorepos)

**Concept**: Separating High-Level Strategy, Middleware (MCP), and Foundations.

### Repo 1: `Strategy` (Policy)
- Pillars: P1 (Reasoning), P5 (C2).

### Repo 2: `Middleware` (Interface)
- Pillars: P2 (MCP Servers), P3 (Toolkits).

### Repo 3: `Foundation` (Substrate)
- Pillars: P4 (Data), P6 (Ops), P7 (Economy).

---

## Rich Hickey Quality Check

> [!TIP]
> **De-complecting Distribution**: By using monorepos, we de-complect the "Unit of Versioning" from the "Unit of Logic". You can still publish individual NPM packages from a monorepo, while keeping the development experience unified.

## Next recommended Actions

1. **Choose a Root Repository**: Identify which existing repo (e.g. `universal-crypto-mcp`) will act as the genesis for the transition.
2. **Standardize Workspaces**: Implement `pnpm workspaces` in the chosen root.
3. **Migrate Pillars**: Start moving P2 and P3 (Tools) as they are the most modular.
