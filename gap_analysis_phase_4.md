# Gap Analysis: Phase 4 Intent Observability & Economy

Applying Rich Hickey's principles of **Simplicity** and **Value** (Constraint) to the Nirholas monorepo.

## 1. Transparency Gap: Operational vs. Strategical

### Observation
The Human Operator currently sees "Results" (Prices) but not the "Intents" (Why).

### Gap
**Separated Realities**. If the Agent makes a mistake, the human cannot see the "Reasoning Path" that led through the substrate. This complects the "Action" with its "Outcome", hiding the middle logic.

### Recommended Action
Create a **Strategic Audit Substrate** (`data/intents/audit/`). Document each link in the chain: `Strategic Intent -> Tactical Dispatch -> Substrate Result`.

---

## 2. Constraint Gap: Unbounded Reasoning

### Observation
Brains currently emit intents for free.

### Gap
**Missing Boundary Constraint**. In a real-world economy (x402), reasoning has a cost (Tokens/Gas). Without this constraint, the system is "Complected with Infinite Resources", which is unnatural for production agents.

### Recommended Action
Implement a **Value-Lock (Economic Guardrail)** in the `IntentDispatcher`. Reasoning is only "Authorized" if it has an attached value-lock (x402).

---

## 3. Tool Gap: Opaque Capabilities

### Observation
20+ UCM tools are registered, but their execution cost and "Trust Level" are not visible.

### Gap
**Implicit Contracts**. The dispatcher trusts all intents equally.

### Recommended Action
Define **"Trust Protocols"** for tools. Some tools (e.g., swapping funds) require "Hard Value-Locks", while others (e.g., getting prices) allow "Soft Value-Locks" (Free).
