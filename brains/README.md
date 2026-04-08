# Intelligence Pillar (Brains)

This directory contains the **Strategic Reasoning Loops** for the Nirholas monorepo. Brains are prohibited from executing tools directly. They must evaluate the market and emit pure **Intent Values** to the shared data substrate.

---

## 🏛 Strategic Workflow

1.  **Evaluate**: The Brain evaluates the market (via data substrate or direct API).
2.  **Reason**: A strategic decision is made (e.g., "The volatility is high, fetch prices").
3.  **Dispatch**: The decision is wrapped as an **Intent** and written to `data/intents/pending`.
4.  **Observe**: The Brain monitors `data/intents/results` for the outcome of its tactical request.

## 🚀 Existing Loops

- **Nirholas Brain**: A high-frequency strategic loop in Python that manages market situational awareness.
  - Entry Point: `python3 src/core/loop.py`

---

## 🛠 Adding a New Brain

To add a new reasoning capability, create a Python script that inherits from the `IntentDispatcherBridge` to communicate with the monorepo substrate.
