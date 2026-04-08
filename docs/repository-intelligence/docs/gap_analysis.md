# Lyra Intel - Rich Hickey Gap Analysis

## Overview
This document summarizes the architectural gaps identified in the Lyra Intel codebase through the lens of Rich Hickey's "Simplicity Matters" and "Simple Made Easy" philosophies.

## 1. Complecting State and Logic
**Gap**: The `LyraIntelEngine` and `APIServer` were historically stateful orchestrators. They managed their own life cycles, dependencies (collectors, analyzers), and mutated internal result maps.
**Risk**: This intertwining makes it difficult to reason about the system, complicates testing, and creates hidden dependencies on initialization order.
**Resolution**: Refactored the core engine into a **Stateless Pipeline**. Logic now operates on an immutable `SystemContext` and transforms data values.

## 2. Values vs. Places
**Gap**: Analysis findings were often scattered across side-effects, threaded mutations, or extracted from temporary directory outputs.
**Risk**: Data was "held in places" (variables, files) rather than being treated as "values" (immutable snapshots).
**Resolution**: Introduced the `Codebase` and `AnalysisResult` dataclasses as **Frozen Values**. The analysis process is now a series of transformations: `RepoPath -> Codebase Snapshot -> Enrichments -> Report`.

## 3. Data-Driven Orchestration
**Gap**: The CLI (`cli.py`) duplicated complex orchestration logic for every command.
**Risk**: High maintenance cost and drift between different entry points (CLI vs. API).
**Resolution**: Transitioned to a **Stateless Workflow Engine**. Workflows are now defined as data (lists of step definitions) and executed by a generic handler.

## 4. De-complecting Environment from Execution
**Gap**: Heavy reliance on `subprocess.run` with string parsing of stdout/stderr to extract metrics.
**Risk**: Fragile coupling with the terminal environment and inconsistent output formats.
**Resolution**: Replaced shell-outs with direct **Functional Engine Calls**. Metrics are now passed as structured data across the entire stack.
